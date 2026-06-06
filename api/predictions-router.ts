import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { predictions, extraPredictions, matches, users } from "@db/schema";
import { eq, and, sql } from "drizzle-orm";

function calculatePoints(
  predictedA: number,
  predictedB: number,
  actualA: number | null,
  actualB: number | null
): number {
  if (actualA === null || actualB === null) return 0;

  // Exact score: 200 points
  if (predictedA === actualA && predictedB === actualB) return 200;

  // Correct draw: 100 points
  if (predictedA === predictedB && actualA === actualB) return 100;

  // Correct winner + exact goals one team: 95 points
  const predictedWinner = predictedA > predictedB ? "A" : predictedA < predictedB ? "B" : "draw";
  const actualWinner = actualA > actualB ? "A" : actualA < actualB ? "B" : "draw";
  if (predictedWinner === actualWinner && predictedWinner !== "draw") {
    if (predictedA === actualA || predictedB === actualB) return 95;
    return 75; // Correct winner only
  }

  // Exact goals one team: 20 points
  if (predictedA === actualA || predictedB === actualB) return 20;

  return 0;
}

export const predictionsRouter = createRouter({
  // Get user's predictions
  myPredictions: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userId = ctx.user.id;
    const userPredictions = await db
      .select({
        id: predictions.id,
        matchId: predictions.matchId,
        predictedA: predictions.predictedA,
        predictedB: predictions.predictedB,
        points: predictions.points,
        createdAt: predictions.createdAt,
      })
      .from(predictions)
      .where(eq(predictions.userId, userId));
    return userPredictions;
  }),

  // Get predictions with match details
  myPredictionsWithMatches: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userId = ctx.user.id;
    const allMatches = await db.select().from(matches).orderBy(matches.matchDate, matches.matchTime);
    const userPredictions = await db
      .select()
      .from(predictions)
      .where(eq(predictions.userId, userId));

    const predMap = new Map(userPredictions.map((p) => [p.matchId, p]));

    return allMatches.map((match) => ({
      match,
      prediction: predMap.get(match.id) ?? null,
    }));
  }),

  // Save or update a prediction
  save: authedQuery
    .input(
      z.object({
        matchId: z.number(),
        predictedA: z.number().min(0).max(20),
        predictedB: z.number().min(0).max(20),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user.id;

      // Check if match exists and is not finished
      const match = await db.select().from(matches).where(eq(matches.id, input.matchId));
      if (!match[0]) throw new Error("Match not found");
      if (match[0].status === "finished") throw new Error("Match already finished");

      // Check existing prediction
      const existing = await db
        .select()
        .from(predictions)
        .where(and(eq(predictions.userId, userId), eq(predictions.matchId, input.matchId)));

      const points = calculatePoints(
        input.predictedA,
        input.predictedB,
        match[0].scoreA,
        match[0].scoreB
      );

      if (existing[0]) {
        await db
          .update(predictions)
          .set({
            predictedA: input.predictedA,
            predictedB: input.predictedB,
            points,
          })
          .where(eq(predictions.id, existing[0].id));
        return { ...existing[0], predictedA: input.predictedA, predictedB: input.predictedB, points };
      } else {
        const result = await db.insert(predictions).values({
          userId,
          matchId: input.matchId,
          predictedA: input.predictedA,
          predictedB: input.predictedB,
          points,
        });
        return { id: Number(result[0].insertId), userId, matchId: input.matchId, predictedA: input.predictedA, predictedB: input.predictedB, points, createdAt: new Date(), updatedAt: new Date() };
      }
    }),

  // Save multiple predictions at once
  saveBulk: authedQuery
    .input(
      z.array(
        z.object({
          matchId: z.number(),
          predictedA: z.number().min(0).max(20),
          predictedB: z.number().min(0).max(20),
        })
      )
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user.id;
      const results = [];

      for (const pred of input) {
        const match = await db.select().from(matches).where(eq(matches.id, pred.matchId));
        if (!match[0] || match[0].status === "finished") continue;

        const points = calculatePoints(pred.predictedA, pred.predictedB, match[0].scoreA, match[0].scoreB);

        const existing = await db
          .select()
          .from(predictions)
          .where(and(eq(predictions.userId, userId), eq(predictions.matchId, pred.matchId)));

        if (existing[0]) {
          await db
            .update(predictions)
            .set({ predictedA: pred.predictedA, predictedB: pred.predictedB, points })
            .where(eq(predictions.id, existing[0].id));
          results.push({ matchId: pred.matchId, predictedA: pred.predictedA, predictedB: pred.predictedB, points });
        } else {
          await db.insert(predictions).values({
            userId, matchId: pred.matchId,
            predictedA: pred.predictedA, predictedB: pred.predictedB, points,
          });
          results.push({ matchId: pred.matchId, predictedA: pred.predictedA, predictedB: pred.predictedB, points });
        }
      }

      // Recalculate total points
      const totalPointsResult = await db
        .select({ total: sql<number>`SUM(${predictions.points})` })
        .from(predictions)
        .where(eq(predictions.userId, userId));
      const totalPoints = totalPointsResult[0]?.total ?? 0;

      await db.update(users).set({ totalPoints }).where(eq(users.id, userId));

      return results;
    }),

  // Get extra predictions
  myExtraPredictions: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const result = await db
      .select()
      .from(extraPredictions)
      .where(eq(extraPredictions.userId, ctx.user.id));
    return result[0] ?? null;
  }),

  // Save extra predictions (champion & top scorer)
  saveExtra: authedQuery
    .input(
      z.object({
        champion: z.string().min(1).max(100),
        topScorer: z.string().min(1).max(100),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user.id;

      const existing = await db
        .select()
        .from(extraPredictions)
        .where(eq(extraPredictions.userId, userId));

      if (existing[0]) {
        await db
          .update(extraPredictions)
          .set({ champion: input.champion, topScorer: input.topScorer })
          .where(eq(extraPredictions.id, existing[0].id));
        return { ...existing[0], ...input };
      } else {
        const result = await db.insert(extraPredictions).values({
          userId,
          champion: input.champion,
          topScorer: input.topScorer,
        });
        return { id: Number(result[0].insertId), userId, ...input, championPoints: 0, topScorerPoints: 0, createdAt: new Date(), updatedAt: new Date() };
      }
    }),
});
