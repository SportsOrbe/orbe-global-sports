import { authRouter } from "./auth-router";
import { matchesRouter } from "./matches-router";
import { predictionsRouter } from "./predictions-router";
import { poolsRouter } from "./pools-router";
import { leaderboardRouter } from "./leaderboard-router";
import { paymentsRouter } from "./payments-router";
import { stripeRouter } from "./stripe-router";
import { auditRouter } from "./audit-router";
import { wildcardsRouter } from "./wildcards-router";
import { createRouter, publicQuery } from "./middleware";

const _ping = publicQuery.query(() => ({ ok: true, ts: Date.now() }));

export const appRouter = createRouter({
  ping: _ping,
  auth: authRouter,
  matches: matchesRouter,
  predictions: predictionsRouter,
  pools: poolsRouter,
  leaderboard: leaderboardRouter,
  payments: paymentsRouter,
  stripe: stripeRouter,
  audit: auditRouter,
  wildcards: wildcardsRouter,
});

export type AppRouter = typeof appRouter;
