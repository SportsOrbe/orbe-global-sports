import { z } from "zod";
import { createRouter, publicQuery, authedQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { wildcards, extraPredictions } from "@db/schema";
import { eq, and } from "drizzle-orm";

export const wildcardsRouter = createRouter({
  // Check if user has purchased wildcards
  myWildcards: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    const userWildcards = await db
      .select()
      .from(wildcards)
      .where(eq(wildcards.userId, ctx.user.id));

    // Get current extra predictions
    const extras = await db
      .select()
      .from(extraPredictions)
      .where(eq(extraPredictions.userId, ctx.user.id));

    return {
      wildcards: userWildcards,
      currentPicks: extras[0] || null,
      canBuyChampion: !userWildcards.some((w) => w.wildcardType === "champion" && w.status !== "expired"),
      canBuyTopScorer: !userWildcards.some((w) => w.wildcardType === "top_scorer" && w.status !== "expired"),
    };
  }),

  // Purchase a wildcard
  purchase: authedQuery
    .input(
      z.object({
        wildcardType: z.enum(["champion", "top_scorer"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();

      // Check if already purchased this type
      const existing = await db
        .select()
        .from(wildcards)
        .where(
          and(
            eq(wildcards.userId, ctx.user.id),
            eq(wildcards.wildcardType, input.wildcardType)
          )
        );

      if (existing.some((w) => w.status !== "expired")) {
        throw new Error("Ya has comprado este comodin");
      }

      // Get current pick to store as original
      const extras = await db
        .select()
        .from(extraPredictions)
        .where(eq(extraPredictions.userId, ctx.user.id));

      const originalValue =
        input.wildcardType === "champion"
          ? extras[0]?.champion
          : extras[0]?.topScorer;

      const result = await db.insert(wildcards).values({
        userId: ctx.user.id,
        wildcardType: input.wildcardType,
        price: 299, // $2.99
        status: "purchased",
        originalValue: originalValue || null,
      });

      return {
        success: true,
        wildcardId: Number(result[0].insertId),
        type: input.wildcardType,
        price: 2.99,
        message: `Comodin para ${input.wildcardType === "champion" ? "cambiar campeon" : "cambiar goleador"} comprado exitosamente`,
      };
    }),

  // Use a wildcard to change pick
  use: authedQuery
    .input(
      z.object({
        wildcardId: z.number(),
        newValue: z.string().min(1).max(100),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();

      // Verify wildcard ownership and status
      const userWildcard = await db
        .select()
        .from(wildcards)
        .where(
          and(
            eq(wildcards.id, input.wildcardId),
            eq(wildcards.userId, ctx.user.id)
          )
        );

      if (!userWildcard[0]) throw new Error("Comodin no encontrado");
      if (userWildcard[0].status !== "purchased") throw new Error("Comodin ya usado o expirado");

      // Update wildcard status
      await db
        .update(wildcards)
        .set({
          status: "used",
          newValue: input.newValue,
          usedAt: new Date(),
        })
        .where(eq(wildcards.id, input.wildcardId));

      // Update the extra prediction
      const extras = await db
        .select()
        .from(extraPredictions)
        .where(eq(extraPredictions.userId, ctx.user.id));

      if (extras[0]) {
        if (userWildcard[0].wildcardType === "champion") {
          await db
            .update(extraPredictions)
            .set({ champion: input.newValue })
            .where(eq(extraPredictions.userId, ctx.user.id));
        } else {
          await db
            .update(extraPredictions)
            .set({ topScorer: input.newValue })
            .where(eq(extraPredictions.userId, ctx.user.id));
        }
      }

      return {
        success: true,
        message: `${userWildcard[0].wildcardType === "champion" ? "Campeon" : "Goleador"} actualizado a: ${input.newValue}`,
      };
    }),

  // Get wildcard price info (public)
  pricing: publicQuery.query(() => ({
    championWildcard: 2.99,
    topScorerWildcard: 2.99,
    bundlePrice: 4.99,
    description: "Cambia tu seleccion de campeon o goleador una vez despues del registro",
  })),
});
