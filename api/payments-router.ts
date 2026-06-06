import { z } from "zod";
import { createRouter, authedQuery, adminQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { payments, users } from "@db/schema";
import { eq, desc, sql, count } from "drizzle-orm";

// Plan pricing
export const planPrices: Record<string, number> = {
  free: 0,
  bronze: 4.99,
  silver: 9.99,
  gold: 14.99,
  platinum: 19.99,
};

// Prize percentage per plan (what % of their OWN pool they win)
export const planPrizes: Record<string, number> = {
  free: 0,
  bronze: 25,
  silver: 50,
  gold: 75,
  platinum: 100,
};

// Platform fee percentage
const PLATFORM_FEE_PCT = 0.10; // 10% to platform
const POOL_FEE_PCT = 0.90;     // 90% to the category prize pool

export const paymentsRouter = createRouter({
  // Create a payment record
  create: authedQuery
    .input(
      z.object({
        plan: z.enum(["free", "bronze", "silver", "gold", "platinum"]),
        amount: z.number().min(0),
        method: z.string(),
        transactionId: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const db = getDb();
      const userId = ctx.user.id;

      const result = await db.insert(payments).values({
        userId,
        plan: input.plan,
        amount: input.amount,
        method: input.method,
        transactionId: input.transactionId ?? null,
        status: "completed",
      });

      // Update user plan
      await db
        .update(users)
        .set({ plan: input.plan })
        .where(eq(users.id, userId));

      return { id: Number(result[0].insertId), ...input, status: "completed" };
    }),

  // Get user's payment history
  myPayments: authedQuery.query(async ({ ctx }) => {
    const db = getDb();
    return db
      .select()
      .from(payments)
      .where(eq(payments.userId, ctx.user.id))
      .orderBy(desc(payments.createdAt));
  }),

  // Get plan pricing (public)
  pricing: authedQuery.query(() => {
    return [
      {
        plan: "free" as const,
        price: planPrices.free,
        prizePercentage: planPrizes.free,
        name: "Free",
        description: "Juega por diversion sin premios en efectivo",
        features: [
          "Predicciones de todos los partidos",
          "Tabla de posiciones global",
          "Sin premios en efectivo",
        ],
        color: "#22C55E",
      },
      {
        plan: "bronze" as const,
        price: planPrices.bronze,
        prizePercentage: planPrizes.bronze,
        name: "Bronze",
        description: "25% del pozo Bronze",
        features: [
          "Predicciones de todos los partidos",
          "25% del pozo Bronze",
          "Tabla de posiciones por plan",
          "Soporte por email",
        ],
        color: "#E65100",
      },
      {
        plan: "silver" as const,
        price: planPrices.silver,
        prizePercentage: planPrizes.silver,
        name: "Silver",
        description: "50% del pozo Silver",
        features: [
          "Todo lo de Bronze",
          "50% del pozo Silver",
          "Predicciones extra (campeon/goleador)",
          "Analisis de predicciones",
        ],
        color: "#616161",
      },
      {
        plan: "gold" as const,
        price: planPrices.gold,
        prizePercentage: planPrizes.gold,
        name: "Gold",
        description: "75% del pozo Gold - Plan mas popular",
        features: [
          "Todo lo de Silver",
          "75% del pozo Gold",
          "Acceso a pools privados",
          "Soporte prioritario",
        ],
        popular: true,
        color: "#F57F17",
      },
      {
        plan: "platinum" as const,
        price: planPrices.platinum,
        prizePercentage: planPrizes.platinum,
        name: "Platinum",
        description: "100% del pozo Platinum - Maximo beneficio",
        features: [
          "Todo lo de Gold",
          "100% del pozo Platinum",
          "Dashboard avanzado",
          "Soporte VIP 24/7",
          "Notificaciones en vivo",
        ],
        color: "#1565C0",
      },
    ];
  }),

  // Admin: Get all payments
  allPayments: adminQuery.query(async () => {
    const db = getDb();
    return db
      .select()
      .from(payments)
      .orderBy(desc(payments.createdAt))
      .limit(200);
  }),

  // Admin: Get stats SEPARATED BY PLAN (separate prize pools)
  stats: adminQuery.query(async () => {
    const db = getDb();

    const totalRevenue = await db
      .select({ total: sql<number>`SUM(${payments.amount})` })
      .from(payments)
      .where(eq(payments.status, "completed"));

    const totalPayments = await db
      .select({ count: count() })
      .from(payments);

    // Revenue and pool per plan (SEPARATE pools)
    const byPlan = await db
      .select({
        plan: payments.plan,
        count: count(),
        revenue: sql<number>`SUM(${payments.amount})`,
      })
      .from(payments)
      .where(eq(payments.status, "completed"))
      .groupBy(payments.plan);

    // Calculate separate prize pools (90% of each plan's revenue)
    const prizePools: Record<string, number> = {};
    for (const item of byPlan) {
      if (item.plan !== "free") {
        prizePools[item.plan] = Math.round((item.revenue ?? 0) * POOL_FEE_PCT);
      }
    }

    return {
      totalRevenue: totalRevenue[0]?.total ?? 0,
      totalPayments: totalPayments[0]?.count ?? 0,
      byPlan,
      prizePools,
      platformFee: Math.round((totalRevenue[0]?.total ?? 0) * PLATFORM_FEE_PCT),
    };
  }),
});
