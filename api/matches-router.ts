import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { teams, matches } from "@db/schema";
import { eq, asc, sql } from "drizzle-orm";

export const matchesRouter = createRouter({
  // Get all teams
  teams: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(teams).orderBy(teams.groupName, teams.name);
  }),

  // Get teams by group
  teamsByGroup: publicQuery
    .input(z.object({ group: z.string().length(1) }))
    .query(async ({ input }) => {
      const db = getDb();
      return db.select().from(teams).where(eq(teams.groupName, input.group));
    }),

  // Get all groups with their teams
  groups: publicQuery.query(async () => {
    const db = getDb();
    const allTeams = await db.select().from(teams).orderBy(teams.groupName, teams.fifaRank);
    const groups: Record<string, typeof allTeams> = {};
    for (const team of allTeams) {
      if (!groups[team.groupName]) groups[team.groupName] = [];
      groups[team.groupName].push(team);
    }
    return groups;
  }),

  // Get all matches
  list: publicQuery
    .input(
      z.object({
        phase: z.string().optional(),
        group: z.string().optional(),
        date: z.string().optional(),
      }).optional()
    )
    .query(async ({ input }) => {
      const db = getDb();
      let query = db.select().from(matches).orderBy(asc(matches.matchDate), asc(matches.matchTime));

      if (input?.phase) {
        return db.select().from(matches)
          .where(eq(matches.phase, input.phase as "group" | "round_of_32" | "round_of_16" | "quarterfinal" | "semifinal" | "third_place" | "final"))
          .orderBy(asc(matches.matchDate), asc(matches.matchTime));
      }
      if (input?.group) {
        return db.select().from(matches)
          .where(eq(matches.groupName, input.group))
          .orderBy(asc(matches.matchDate), asc(matches.matchTime));
      }
      if (input?.date) {
        return db.select().from(matches)
          .where(sql`DATE(${matches.matchDate}) = ${input.date}`)
          .orderBy(asc(matches.matchTime));
      }
      return query;
    }),

  // Get match by id
  byId: publicQuery
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      const result = await db.select().from(matches).where(eq(matches.id, input.id));
      return result[0] ?? null;
    }),

  // Get unique match dates
  dates: publicQuery.query(async () => {
    const db = getDb();
    const result = await db.select({ date: matches.matchDate }).from(matches)
      .groupBy(matches.matchDate)
      .orderBy(asc(matches.matchDate));
    return result.map((r) => r.date);
  }),
});
