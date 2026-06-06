import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { predictions, users } from "@db/schema";
import { eq, desc, sql, count, and } from "drizzle-orm";

export const leaderboardRouter = createRouter({
  // Get global leaderboard (all users mixed - for reference only)
  global: publicQuery
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      const limit = input?.limit ?? 50;
      const offset = input?.offset ?? 0;

      const leaderboardData = await db
        .select({
          userId: users.id,
          name: users.name,
          avatar: users.avatar,
          plan: users.plan,
          country: users.country,
          totalPoints: users.totalPoints,
          correctPredictions: users.correctPredictions,
        })
        .from(users)
        .orderBy(desc(users.totalPoints))
        .limit(limit)
        .offset(offset);

      const result = [];
      for (let i = 0; i < leaderboardData.length; i++) {
        const user = leaderboardData[i];
        const totalPreds = await db
          .select({ count: count() })
          .from(predictions)
          .where(eq(predictions.userId, user.userId));

        const totalCount = totalPreds[0]?.count ?? 0;
        const accuracy = totalCount > 0 ? Math.round((user.correctPredictions / totalCount) * 100) : 0;

        result.push({
          rank: offset + i + 1,
          ...user,
          totalPredictions: totalCount,
          accuracy,
        });
      }

      return result;
    }),

  // Get leaderboard filtered BY PLAN - this is the main competition
  byPlan: publicQuery
    .input(
      z.object({
        plan: z.enum(["bronze", "silver", "gold", "platinum"]),
        limit: z.number().min(1).max(100).default(50),
        offset: z.number().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();

      // Get only users with this specific plan
      const leaderboardData = await db
        .select({
          userId: users.id,
          name: users.name,
          avatar: users.avatar,
          plan: users.plan,
          country: users.country,
          totalPoints: users.totalPoints,
          correctPredictions: users.correctPredictions,
        })
        .from(users)
        .where(eq(users.plan, input.plan))
        .orderBy(desc(users.totalPoints))
        .limit(input.limit)
        .offset(input.offset);

      const result = [];
      for (let i = 0; i < leaderboardData.length; i++) {
        const user = leaderboardData[i];
        const totalPreds = await db
          .select({ count: count() })
          .from(predictions)
          .where(eq(predictions.userId, user.userId));

        const totalCount = totalPreds[0]?.count ?? 0;
        const accuracy = totalCount > 0 ? Math.round((user.correctPredictions / totalCount) * 100) : 0;

        result.push({
          rank: i + 1,
          ...user,
          totalPredictions: totalCount,
          accuracy,
        });
      }

      return result;
    }),

  // Get top 3 for each plan category (for homepage display)
  topByPlan: publicQuery
    .input(
      z.object({
        plan: z.enum(["bronze", "silver", "gold", "platinum"]),
      })
    )
    .query(async ({ input }) => {
      const db = getDb();

      const top = await db
        .select({
          userId: users.id,
          name: users.name,
          avatar: users.avatar,
          plan: users.plan,
          totalPoints: users.totalPoints,
          country: users.country,
        })
        .from(users)
        .where(eq(users.plan, input.plan))
        .orderBy(desc(users.totalPoints))
        .limit(3);

      return top.map((u, i) => ({
        rank: i + 1,
        ...u,
      }));
    }),

  // Get top 3 globally (legacy)
  topThree: publicQuery.query(async () => {
    const db = getDb();
    const top = await db
      .select({
        userId: users.id,
        name: users.name,
        avatar: users.avatar,
        plan: users.plan,
        totalPoints: users.totalPoints,
        country: users.country,
      })
      .from(users)
      .orderBy(desc(users.totalPoints))
      .limit(3);

    return top.map((u, i) => ({
      rank: i + 1,
      ...u,
    }));
  }),

  // Get user's rank and stats (including rank within their plan)
  myStats: publicQuery
    .input(z.object({ userId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();

      const user = await db
        .select()
        .from(users)
        .where(eq(users.id, input.userId));
      if (!user[0]) return null;

      const totalPreds = await db
        .select({ count: count() })
        .from(predictions)
        .where(eq(predictions.userId, input.userId));

      const correctPreds = await db
        .select({ count: count() })
        .from(predictions)
        .where(sql`${predictions.userId} = ${input.userId} AND ${predictions.points} > 0`);

      // Global rank
      const higherRanked = await db
        .select({ count: count() })
        .from(users)
        .where(sql`${users.totalPoints} > ${user[0].totalPoints}`);

      // Plan rank (rank within their own plan category)
      let planRank = null;
      if (user[0].plan !== "free") {
        const higherInPlan = await db
          .select({ count: count() })
          .from(users)
          .where(
            and(
              eq(users.plan, user[0].plan),
              sql`${users.totalPoints} > ${user[0].totalPoints}`
            )
          );
        planRank = (higherInPlan[0]?.count ?? 0) + 1;
      }

      const totalCount = totalPreds[0]?.count ?? 0;
      const correctCount = correctPreds[0]?.count ?? 0;

      return {
        rank: (higherRanked[0]?.count ?? 0) + 1,
        planRank,
        totalPoints: user[0].totalPoints,
        totalPredictions: totalCount,
        correctPredictions: correctCount,
        accuracy: totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0,
        plan: user[0].plan,
      };
    }),

  // Get prediction distribution for a match
  matchDistribution: publicQuery
    .input(z.object({ matchId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const preds = await db
        .select({
          predictedA: predictions.predictedA,
          predictedB: predictions.predictedB,
        })
        .from(predictions)
        .where(eq(predictions.matchId, input.matchId));

      let homeWins = 0, draws = 0, awayWins = 0;
      for (const p of preds) {
        if (p.predictedA > p.predictedB) homeWins++;
        else if (p.predictedA === p.predictedB) draws++;
        else awayWins++;
      }

      return {
        total: preds.length,
        homeWins,
        draws,
        awayWins,
        homePercent: preds.length > 0 ? Math.round((homeWins / preds.length) * 100) : 0,
        drawPercent: preds.length > 0 ? Math.round((draws / preds.length) * 100) : 0,
        awayPercent: preds.length > 0 ? Math.round((awayWins / preds.length) * 100) : 0,
      };
    }),
});
