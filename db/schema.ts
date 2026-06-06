import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  int,
  bigint,
  date,
  time,
} from "drizzle-orm/mysql-core";

// Users (OAuth authenticated)
export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  country: varchar("country", { length: 100 }),
  plan: mysqlEnum("plan", ["free", "bronze", "silver", "gold", "platinum"]).default("free").notNull(),
  totalPoints: int("totalPoints").default(0).notNull(),
  correctPredictions: int("correctPredictions").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
  registrationIp: varchar("registrationIp", { length: 45 }),
  lastSignInIp: varchar("lastSignInIp", { length: 45 }),
  fingerprint: varchar("fingerprint", { length: 64 }),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Teams (48 World Cup teams)
export const teams = mysqlTable("teams", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  code: varchar("code", { length: 3 }).notNull(),
  groupName: varchar("groupName", { length: 1 }).notNull(),
  confederation: varchar("confederation", { length: 50 }).notNull(),
  flag: varchar("flag", { length: 10 }).notNull(), // emoji flag
  fifaRank: int("fifaRank"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Team = typeof teams.$inferSelect;

// Matches (104 World Cup matches)
export const matches = mysqlTable("matches", {
  id: serial("id").primaryKey(),
  matchNumber: int("matchNumber").notNull(),
  groupName: varchar("groupName", { length: 1 }),
  phase: mysqlEnum("phase", [
    "group",
    "round_of_32",
    "round_of_16",
    "quarterfinal",
    "semifinal",
    "third_place",
    "final",
  ]).notNull(),
  teamAId: bigint("teamAId", { mode: "number", unsigned: true }),
  teamBId: bigint("teamBId", { mode: "number", unsigned: true }),
  teamAName: varchar("teamAName", { length: 100 }).notNull(),
  teamBName: varchar("teamBName", { length: 100 }).notNull(),
  teamACode: varchar("teamACode", { length: 3 }).notNull(),
  teamBCode: varchar("teamBCode", { length: 3 }).notNull(),
  matchDate: date("matchDate").notNull(),
  matchTime: time("matchTime").notNull(),
  stadium: varchar("stadium", { length: 200 }),
  city: varchar("city", { length: 100 }),
  scoreA: int("scoreA"),
  scoreB: int("scoreB"),
  status: mysqlEnum("status", ["scheduled", "live", "finished"]).default("scheduled").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Match = typeof matches.$inferSelect;

// Predictions (user predictions for each match)
export const predictions = mysqlTable("predictions", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  matchId: bigint("matchId", { mode: "number", unsigned: true }).notNull(),
  predictedA: int("predictedA").notNull(),
  predictedB: int("predictedB").notNull(),
  points: int("points").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

export type Prediction = typeof predictions.$inferSelect;

// Extra Predictions (champion & top scorer)
export const extraPredictions = mysqlTable("extraPredictions", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  champion: varchar("champion", { length: 100 }),
  topScorer: varchar("topScorer", { length: 100 }),
  championPoints: int("championPoints").default(0).notNull(),
  topScorerPoints: int("topScorerPoints").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});

// Pools (groups of users competing)
export const pools = mysqlTable("pools", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  code: varchar("code", { length: 20 }).notNull().unique(),
  type: mysqlEnum("type", ["public", "private"]).default("public").notNull(),
  entryFee: int("entryFee").default(0).notNull(),
  prizePool: int("prizePool").default(0).notNull(),
  creatorId: bigint("creatorId", { mode: "number", unsigned: true }).notNull(),
  maxMembers: int("maxMembers").default(100).notNull(),
  status: mysqlEnum("status", ["active", "closed", "finished"]).default("active").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Pool Members
export const poolMembers = mysqlTable("poolMembers", {
  id: serial("id").primaryKey(),
  poolId: bigint("poolId", { mode: "number", unsigned: true }).notNull(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  joinedAt: timestamp("joinedAt").defaultNow().notNull(),
});

// Payments
export const payments = mysqlTable("payments", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  plan: mysqlEnum("plan", ["free", "bronze", "silver", "gold", "platinum"]).notNull(),
  amount: int("amount").notNull(),
  status: mysqlEnum("status", ["pending", "completed", "failed"]).default("pending").notNull(),
  method: varchar("method", { length: 50 }),
  transactionId: varchar("transactionId", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

// Leaderboard cache (updated periodically)
export const leaderboard = mysqlTable("leaderboard", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  rank: int("rank").notNull(),
  totalPoints: int("totalPoints").default(0).notNull(),
  exactScores: int("exactScores").default(0).notNull(),
  correctWinners: int("correctWinners").default(0).notNull(),
  totalPredictions: int("totalPredictions").default(0).notNull(),
  accuracy: int("accuracy").default(0).notNull(), // percentage * 100
  updatedAt: timestamp("updatedAt").defaultNow().notNull(),
});

// Wildcards (comodines) - allow users to change champion/top scorer after registration
export const wildcards = mysqlTable("wildcards", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  wildcardType: mysqlEnum("wildcardType", ["champion", "top_scorer"]).notNull(),
  price: int("price").default(299).notNull(), // in cents ($2.99)
  status: mysqlEnum("status", ["purchased", "used", "expired"]).default("purchased").notNull(),
  originalValue: varchar("originalValue", { length: 100 }), // original champion/scorer pick
  newValue: varchar("newValue", { length: 100 }), // new pick after using wildcard
  usedAt: timestamp("usedAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Wildcard = typeof wildcards.$inferSelect;

// Private Pool Invites (for joining private pools)
export const poolInvites = mysqlTable("poolInvites", {
  id: serial("id").primaryKey(),
  poolId: bigint("poolId", { mode: "number", unsigned: true }).notNull(),
  inviteCode: varchar("inviteCode", { length: 20 }).notNull().unique(),
  createdBy: bigint("createdBy", { mode: "number", unsigned: true }).notNull(),
  maxUses: int("maxUses").default(1).notNull(),
  usesCount: int("usesCount").default(0).notNull(),
  expiresAt: timestamp("expiresAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
