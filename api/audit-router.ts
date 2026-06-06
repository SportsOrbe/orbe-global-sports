import { z } from "zod";
import { createRouter, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { users, payments, predictions } from "@db/schema";
import { eq, sql, count } from "drizzle-orm";

export const auditRouter = createRouter({
  // Detect suspicious accounts: multiple accounts from same IP
  ipDuplicates: adminQuery.query(async () => {
    const db = getDb();

    // Find IPs with 2+ registered accounts
    const ipGroups = await db
      .select({
        ip: users.registrationIp,
        count: count(),
      })
      .from(users)
      .where(sql`${users.registrationIp} IS NOT NULL`)
      .groupBy(users.registrationIp)
      .having(sql`${count()} > 1`);

    const results = [];
    for (const group of ipGroups) {
      if (!group.ip) continue;
      const accounts = await db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          plan: users.plan,
          createdAt: users.createdAt,
        })
        .from(users)
        .where(eq(users.registrationIp, group.ip))
        .orderBy(users.createdAt);

      results.push({
        ip: group.ip,
        accountCount: group.count,
        accounts,
      });
    }

    return results;
  }),

  // Detect duplicate payment methods (same card in multiple accounts)
  paymentDuplicates: adminQuery.query(async () => {
    const db = getDb();

    // Find transactionIds used by multiple different users
    const txGroups = await db
      .select({
        txId: payments.transactionId,
        count: count(),
      })
      .from(payments)
      .where(sql`${payments.transactionId} IS NOT NULL AND ${payments.status} = 'completed'`)
      .groupBy(payments.transactionId)
      .having(sql`${count()} > 1`);

    const results = [];
    for (const group of txGroups) {
      if (!group.txId) continue;
      const accounts = await db
        .select({
          userId: payments.userId,
          plan: payments.plan,
          amount: payments.amount,
          method: payments.method,
          createdAt: payments.createdAt,
        })
        .from(payments)
        .where(eq(payments.transactionId, group.txId));

      results.push({
        transactionId: group.txId,
        usageCount: group.count,
        accounts,
      });
    }

    return results;
  }),

  // Detect accounts with identical prediction patterns (highly suspicious)
  predictionClones: adminQuery
    .input(z.object({ similarityThreshold: z.number().default(0.95) }).optional())
    .query(async ({ input }) => {
      const db = getDb();
      const threshold = input?.similarityThreshold ?? 0.95;

      // Get users with predictions who are NOT free
      const activeUsers = await db
        .select({
          id: users.id,
          name: users.name,
          plan: users.plan,
        })
        .from(users)
        .where(sql`${users.plan} != 'free'`)
        .limit(100);

      // Get predictions for each user
      const userPredictions: Record<number, string> = {};
      for (const u of activeUsers) {
        const preds = await db
          .select({
            matchId: predictions.matchId,
            a: predictions.predictedA,
            b: predictions.predictedB,
          })
          .from(predictions)
          .where(eq(predictions.userId, u.id))
          .orderBy(predictions.matchId);

        // Create a hash/signature of predictions
        const sig = preds.map((p) => `${p.matchId}:${p.a}-${p.b}`).join("|");
        userPredictions[u.id] = sig;
      }

      // Find users with identical signatures
      const clones: { userA: typeof activeUsers[0]; userB: typeof activeUsers[0]; matchPercent: number }[] = [];
      const checked = new Set<string>();

      for (let i = 0; i < activeUsers.length; i++) {
        for (let j = i + 1; j < activeUsers.length; j++) {
          const uA = activeUsers[i];
          const uB = activeUsers[j];
          const key = `${uA.id}-${uB.id}`;
          if (checked.has(key)) continue;
          checked.add(key);

          const sigA = userPredictions[uA.id];
          const sigB = userPredictions[uB.id];

          if (!sigA || !sigB || sigA.length === 0 || sigB.length === 0) continue;

          // Compare prediction sets
          const predsA = sigA.split("|");
          const predsB = sigB.split("|");

          const common = predsA.filter((p) => predsB.includes(p));
          const maxLen = Math.max(predsA.length, predsB.length);
          if (maxLen === 0) continue;

          const similarity = common.length / maxLen;
          if (similarity >= threshold) {
            clones.push({ userA: uA, userB: uB, matchPercent: Math.round(similarity * 100) });
          }
        }
      }

      return clones;
    }),

  // Stats for admin dashboard
  fraudStats: adminQuery.query(async () => {
    const db = getDb();

    const totalUsers = await db.select({ count: count() }).from(users);
    const paidUsers = await db.select({ count: count() }).from(users).where(sql`${users.plan} != 'free'`);

    // IPs with multiple accounts
    const multiIp = await db
      .select({ count: count() })
      .from(users)
      .where(sql`${users.registrationIp} IS NOT NULL`)
      .groupBy(users.registrationIp)
      .having(sql`${count()} > 1`);

    return {
      totalUsers: totalUsers[0]?.count ?? 0,
      paidUsers: paidUsers[0]?.count ?? 0,
      suspiciousIps: multiIp.length,
    };
  }),
});
