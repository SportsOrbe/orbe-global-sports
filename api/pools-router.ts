import { z } from "zod";
import { createRouter, publicQuery, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { pools, poolMembers, users, poolInvites, predictions } from "@db/schema";
import { eq, and, sql, like } from "drizzle-orm";

function generatePoolCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

export const poolsRouter = createRouter({
  // List all public pools
  list: publicQuery
    .input(
      z.object({
        search: z.string().optional(),
        type: z.enum(["all", "public", "private"]).optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      let query = db.select().from(pools).orderBy(sql`${pools.createdAt} DESC`);

      if (input?.search) {
        return db.select().from(pools)
          .where(like(pools.name, `%${input.search}%`))
          .orderBy(sql`${pools.createdAt} DESC`);
      }
      if (input?.type && input.type !== "all") {
        return db.select().from(pools)
          .where(eq(pools.type, input.type))
          .orderBy(sql`${pools.createdAt} DESC`);
      }
      return query;
    }),

  // Get pool by ID with member count
  byId: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const pool = await db.select().from(pools).where(eq(pools.id, input.id));
      if (!pool[0]) return null;

      const members = await db
        .select({
          id: poolMembers.id,
          userId: poolMembers.userId,
          joinedAt: poolMembers.joinedAt,
          name: users.name,
          avatar: users.avatar,
        })
        .from(poolMembers)
        .leftJoin(users, eq(poolMembers.userId, users.id))
        .where(eq(poolMembers.poolId, input.id));

      return { ...pool[0], members, memberCount: members.length };
    }),

  // Create a new pool
  create: authedQuery
    .input(
      z.object({
        name: z.string().min(3).max(200),
        type: z.enum(["public", "private"]),
        entryFee: z.number().min(0).max(1000),
        maxMembers: z.number().min(2).max(1000).default(100),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const code = generatePoolCode();

      const result = await db.insert(pools).values({
        name: input.name,
        code,
        type: input.type,
        entryFee: input.entryFee,
        prizePool: 0,
        creatorId: ctx.user.id,
        maxMembers: input.maxMembers,
      });

      // Auto-join creator
      const poolId = Number(result[0].insertId);
      await db.insert(poolMembers).values({
        poolId,
        userId: ctx.user.id,
      });

      return { id: poolId, code, ...input };
    }),

  // Join a pool
  join: authedQuery
    .input(z.object({ code: z.string().length(6) }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();

      const pool = await db.select().from(pools).where(eq(pools.code, input.code));
      if (!pool[0]) throw new Error("Pool not found");
      if (pool[0].status !== "active") throw new Error("Pool is not active");

      // Check if already member
      const existing = await db
        .select()
        .from(poolMembers)
        .where(
          and(
            eq(poolMembers.poolId, pool[0].id),
            eq(poolMembers.userId, ctx.user.id)
          )
        );
      if (existing[0]) throw new Error("Already a member of this pool");

      // Check max members
      const memberCount = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(poolMembers)
        .where(eq(poolMembers.poolId, pool[0].id));
      if ((memberCount[0]?.count ?? 0) >= pool[0].maxMembers) {
        throw new Error("Pool is full");
      }

      await db.insert(poolMembers).values({
        poolId: pool[0].id,
        userId: ctx.user.id,
      });

      return { success: true, poolId: pool[0].id, poolName: pool[0].name };
    }),

  // Get my pools
  myPools: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const myPoolIds = await db
      .select({ poolId: poolMembers.poolId })
      .from(poolMembers)
      .where(eq(poolMembers.userId, ctx.user.id));

    if (myPoolIds.length === 0) return [];

    const poolList = [];
    for (const { poolId } of myPoolIds) {
      const pool = await db.select().from(pools).where(eq(pools.id, poolId));
      if (pool[0]) {
        const count = await db
          .select({ count: sql<number>`COUNT(*)` })
          .from(poolMembers)
          .where(eq(poolMembers.poolId, poolId));
        poolList.push({ ...pool[0], memberCount: count[0]?.count ?? 0 });
      }
    }
    return poolList;
  }),

  // Create invite code for private pool
  createInvite: authedQuery
    .input(
      z.object({
        poolId: z.number(),
        maxUses: z.number().min(1).max(100).default(10),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();

      // Verify pool ownership
      const pool = await db.select().from(pools).where(eq(pools.id, input.poolId));
      if (!pool[0]) throw new Error("Pool no encontrado");
      if (pool[0].creatorId !== ctx.user.id) throw new Error("Solo el creador puede generar invitaciones");

      const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      let code = "";
      for (let i = 0; i < 8; i++) code += chars[Math.floor(Math.random() * chars.length)];

      await db.insert(poolInvites).values({
        poolId: input.poolId,
        inviteCode: code,
        createdBy: ctx.user.id,
        maxUses: input.maxUses,
      });

      return { inviteCode: code, poolId: input.poolId, maxUses: input.maxUses };
    }),

  // Join via invite code
  joinByInvite: authedQuery
    .input(z.object({ inviteCode: z.string().length(8) }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();

      const invite = await db
        .select()
        .from(poolInvites)
        .where(eq(poolInvites.inviteCode, input.inviteCode));

      if (!invite[0]) throw new Error("Codigo de invitacion invalido");
      if (invite[0].usesCount >= invite[0].maxUses) throw new Error("Codigo agotado");

      const pool = await db.select().from(pools).where(eq(pools.id, invite[0].poolId));
      if (!pool[0]) throw new Error("Pool no encontrado");

      // Check if already member
      const existing = await db
        .select()
        .from(poolMembers)
        .where(
          and(
            eq(poolMembers.poolId, pool[0].id),
            eq(poolMembers.userId, ctx.user.id)
          )
        );
      if (existing[0]) throw new Error("Ya eres miembro de este pool");

      // Check max members
      const memberCount = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(poolMembers)
        .where(eq(poolMembers.poolId, pool[0].id));
      if ((memberCount[0]?.count ?? 0) >= pool[0].maxMembers) {
        throw new Error("Pool esta lleno");
      }

      await db.insert(poolMembers).values({
        poolId: pool[0].id,
        userId: ctx.user.id,
      });

      // Update uses count
      await db
        .update(poolInvites)
        .set({ usesCount: invite[0].usesCount + 1 })
        .where(eq(poolInvites.id, invite[0].id));

      return { success: true, poolId: pool[0].id, poolName: pool[0].name };
    }),

  // Get pool leaderboard (internal ranking)
  leaderboard: publicQuery
    .input(z.object({ poolId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();

      const pool = await db.select().from(pools).where(eq(pools.id, input.poolId));
      if (!pool[0]) return null;

      // Get all members
      const members = await db
        .select({
          userId: poolMembers.userId,
          name: users.name,
          avatar: users.avatar,
        })
        .from(poolMembers)
        .leftJoin(users, eq(poolMembers.userId, users.id))
        .where(eq(poolMembers.poolId, input.poolId));

      // Calculate points for each member
      const leaderboardData = [];
      for (const member of members) {
        const userPredictions = await db
          .select({
            points: predictions.points,
          })
          .from(predictions)
          .where(eq(predictions.userId, member.userId));

        const totalPoints = userPredictions.reduce((sum, p) => sum + (p.points || 0), 0);
        const exactScores = userPredictions.filter((p) => p.points === 200).length;
        const totalPreds = userPredictions.length;

        leaderboardData.push({
          userId: member.userId,
          name: member.name || "Anonimo",
          avatar: member.avatar,
          totalPoints,
          exactScores,
          totalPredictions: totalPreds,
        });
      }

      // Sort by points descending
      leaderboardData.sort((a, b) => b.totalPoints - a.totalPoints);

      // Add rank
      return leaderboardData.map((entry, idx) => ({ ...entry, rank: idx + 1 }));
    }),

  // Leave pool
  leave: authedQuery
    .input(z.object({ poolId: z.number() }))
    .mutation(async ({ ctx, input }) => {
      const db = getDb();

      // Can't leave if you're the creator
      const pool = await db.select().from(pools).where(eq(pools.id, input.poolId));
      if (pool[0]?.creatorId === ctx.user.id) {
        throw new Error("El creador no puede abandonar su propio pool");
      }

      await db
        .delete(poolMembers)
        .where(
          and(
            eq(poolMembers.poolId, input.poolId),
            eq(poolMembers.userId, ctx.user.id)
          )
        );

      return { success: true };
    }),
});
