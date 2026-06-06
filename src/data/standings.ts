// Standings calculation engine for World Cup 2026 groups
import type { Match } from "./matches";
import { getGroupTeams } from "./teams";

export interface TeamStanding {
  teamName: string;
  teamCode: string;
  teamFlag: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ("W" | "D" | "L")[];
}

export interface GroupStandings {
  groupName: string;
  standings: TeamStanding[];
}

export function calculateStandings(matches: Match[]): GroupStandings[] {
  const groups = [
    "A", "B", "C", "D", "E", "F",
    "G", "H", "I", "J", "K", "L",
  ];

  return groups.map((group) => {
    const groupMatches = matches.filter(
      (m) => m.groupName === group && m.status === "finished" && m.scoreA !== null && m.scoreB !== null
    );

    const teams = getGroupTeams(group);
    const standingsMap = new Map<string, TeamStanding>();

    // Initialize all teams with 0 stats
    for (const team of teams) {
      standingsMap.set(team.code, {
        teamName: team.name,
        teamCode: team.code,
        teamFlag: team.isoCode,
        played: 0,
        won: 0,
        drawn: 0,
        lost: 0,
        goalsFor: 0,
        goalsAgainst: 0,
        goalDifference: 0,
        points: 0,
        form: [],
      });
    }

    // Process finished matches
    for (const match of groupMatches) {
      const teamA = standingsMap.get(match.teamACode);
      const teamB = standingsMap.get(match.teamBCode);
      if (!teamA || !teamB || match.scoreA === null || match.scoreB === null) continue;

      const scoreA = match.scoreA;
      const scoreB = match.scoreB;

      // Update played
      teamA.played++;
      teamB.played++;

      // Update goals
      teamA.goalsFor += scoreA;
      teamA.goalsAgainst += scoreB;
      teamB.goalsFor += scoreB;
      teamB.goalsAgainst += scoreA;

      // Update results
      if (scoreA > scoreB) {
        teamA.won++;
        teamA.points += 3;
        teamA.form.unshift("W");
        teamB.lost++;
        teamB.form.unshift("L");
      } else if (scoreA < scoreB) {
        teamB.won++;
        teamB.points += 3;
        teamB.form.unshift("W");
        teamA.lost++;
        teamA.form.unshift("L");
      } else {
        teamA.drawn++;
        teamA.points += 1;
        teamA.form.unshift("D");
        teamB.drawn++;
        teamB.points += 1;
        teamB.form.unshift("D");
      }

      // Keep only last 5 form results
      teamA.form = teamA.form.slice(0, 5);
      teamB.form = teamB.form.slice(0, 5);
    }

    // Calculate goal difference
    const standings = Array.from(standingsMap.values());
    for (const s of standings) {
      s.goalDifference = s.goalsFor - s.goalsAgainst;
    }

    // Sort: Points -> Goal Difference -> Goals For -> Head to head (simplified)
    standings.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
      if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
      return a.teamName.localeCompare(b.teamName);
    });

    return { groupName: group, standings };
  });
}

// Get team stats for a specific group
export function getGroupStats(groupName: string, matches: Match[]): TeamStanding[] {
  const groupMatches = matches.filter(
    (m) => m.groupName === groupName && m.status === "finished" && m.scoreA !== null && m.scoreB !== null
  );

  const teams = getGroupTeams(groupName);
  const standingsMap = new Map<string, TeamStanding>();

  for (const team of teams) {
    standingsMap.set(team.code, {
      teamName: team.name,
      teamCode: team.code,
      teamFlag: team.isoCode,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDifference: 0,
      points: 0,
      form: [],
    });
  }

  for (const match of groupMatches) {
    const teamA = standingsMap.get(match.teamACode);
    const teamB = standingsMap.get(match.teamBCode);
    if (!teamA || !teamB || match.scoreA === null || match.scoreB === null) continue;

    const scoreA = match.scoreA;
    const scoreB = match.scoreB;

    teamA.played++;
    teamB.played++;
    teamA.goalsFor += scoreA;
    teamA.goalsAgainst += scoreB;
    teamB.goalsFor += scoreB;
    teamB.goalsAgainst += scoreA;

    if (scoreA > scoreB) {
      teamA.won++; teamA.points += 3; teamA.form.unshift("W");
      teamB.lost++; teamB.form.unshift("L");
    } else if (scoreA < scoreB) {
      teamB.won++; teamB.points += 3; teamB.form.unshift("W");
      teamA.lost++; teamA.form.unshift("L");
    } else {
      teamA.drawn++; teamA.points += 1; teamA.form.unshift("D");
      teamB.drawn++; teamB.points += 1; teamB.form.unshift("D");
    }

    teamA.form = teamA.form.slice(0, 5);
    teamB.form = teamB.form.slice(0, 5);
  }

  const standings = Array.from(standingsMap.values());
  for (const s of standings) {
    s.goalDifference = s.goalsFor - s.goalsAgainst;
  }

  standings.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    return a.teamName.localeCompare(b.teamName);
  });

  return standings;
}

// Simulate match result (for testing/demo purposes)
export function simulateMatchResult(match: Match): Match {
  if (match.status === "finished") return match;
  return {
    ...match,
    scoreA: Math.floor(Math.random() * 4),
    scoreB: Math.floor(Math.random() * 4),
    status: "finished" as const,
  };
}
