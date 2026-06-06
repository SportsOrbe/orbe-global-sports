import { getGroupTeams } from "./teams";

export interface Match {
  id: number;
  matchNumber: number;
  groupName: string | null;
  phase: string;
  teamAName: string;
  teamBName: string;
  teamACode: string;
  teamBCode: string;
  teamAFlag: string;
  teamBFlag: string;
  matchDate: string;
  matchTime: string;
  stadium: string;
  city: string;
  scoreA: number | null;
  scoreB: number | null;
  status: string;
}

const stadiums = [
  { name: "Estadio Azteca", city: "Mexico City, Mexico" },
  { name: "AT&T Stadium", city: "Arlington, TX, USA" },
  { name: "SoFi Stadium", city: "Los Angeles, CA, USA" },
  { name: "MetLife Stadium", city: "New York, NJ, USA" },
  { name: "Hard Rock Stadium", city: "Miami, FL, USA" },
  { name: "Levi's Stadium", city: "San Francisco, CA, USA" },
  { name: "Lumen Field", city: "Seattle, WA, USA" },
  { name: "Mercedes-Benz Stadium", city: "Atlanta, GA, USA" },
  { name: "BC Place", city: "Vancouver, Canada" },
  { name: "BMO Field", city: "Toronto, Canada" },
  { name: "Estadio Akron", city: "Guadalajara, Mexico" },
  { name: "Estadio BBVA", city: "Monterrey, Mexico" },
  { name: "NRG Stadium", city: "Houston, TX, USA" },
  { name: "Gillette Stadium", city: "Boston, MA, USA" },
  { name: "Lincoln Financial Field", city: "Philadelphia, PA, USA" },
  { name: "Arrowhead Stadium", city: "Kansas City, MO, USA" },
];

function s(n: number) { return stadiums[n % stadiums.length]; }
function offsetDate(base: string, offset: number) {
  const date = new Date(base + "T12:00:00");
  date.setDate(date.getDate() + offset);
  return date.toISOString().split("T")[0];
}

function generateGroupMatches(group: string, startNum: number, baseDate: string): Match[] {
  const teams = getGroupTeams(group);
  if (teams.length !== 4) return [];
  const [a, b, c, d] = teams;
  const st = (n: number) => s(n);

  return [
    { id: startNum, matchNumber: startNum, groupName: group, phase: "group", teamAName: a.name, teamBName: b.name, teamACode: a.code, teamBCode: b.code, teamAFlag: a.isoCode, teamBFlag: b.isoCode, matchDate: offsetDate(baseDate, 0), matchTime: "13:00", stadium: st(startNum).name, city: st(startNum).city, scoreA: null, scoreB: null, status: "scheduled" },
    { id: startNum+1, matchNumber: startNum+1, groupName: group, phase: "group", teamAName: c.name, teamBName: d.name, teamACode: c.code, teamBCode: d.code, teamAFlag: c.isoCode, teamBFlag: d.isoCode, matchDate: offsetDate(baseDate, 0), matchTime: "16:00", stadium: st(startNum+1).name, city: st(startNum+1).city, scoreA: null, scoreB: null, status: "scheduled" },
    { id: startNum+2, matchNumber: startNum+2, groupName: group, phase: "group", teamAName: a.name, teamBName: c.name, teamACode: a.code, teamBCode: c.code, teamAFlag: a.isoCode, teamBFlag: c.isoCode, matchDate: offsetDate(baseDate, 5), matchTime: "13:00", stadium: st(startNum+2).name, city: st(startNum+2).city, scoreA: null, scoreB: null, status: "scheduled" },
    { id: startNum+3, matchNumber: startNum+3, groupName: group, phase: "group", teamAName: b.name, teamBName: d.name, teamACode: b.code, teamBCode: d.code, teamAFlag: b.isoCode, teamBFlag: d.isoCode, matchDate: offsetDate(baseDate, 5), matchTime: "16:00", stadium: st(startNum+3).name, city: st(startNum+3).city, scoreA: null, scoreB: null, status: "scheduled" },
    { id: startNum+4, matchNumber: startNum+4, groupName: group, phase: "group", teamAName: a.name, teamBName: d.name, teamACode: a.code, teamBCode: d.code, teamAFlag: a.isoCode, teamBFlag: d.isoCode, matchDate: offsetDate(baseDate, 10), matchTime: "15:00", stadium: st(startNum+4).name, city: st(startNum+4).city, scoreA: null, scoreB: null, status: "scheduled" },
    { id: startNum+5, matchNumber: startNum+5, groupName: group, phase: "group", teamAName: b.name, teamBName: c.name, teamACode: b.code, teamBCode: c.code, teamAFlag: b.isoCode, teamBFlag: c.isoCode, matchDate: offsetDate(baseDate, 10), matchTime: "15:00", stadium: st(startNum+5).name, city: st(startNum+5).city, scoreA: null, scoreB: null, status: "scheduled" },
  ];
}

// Build all matches
export const allMatches: Match[] = [];
let matchNum = 1;

// Groups A-L (6 matches each = 72 group matches)
// Group A: June 11-21
allMatches.push(...generateGroupMatches("A", matchNum, "2026-06-11"));
matchNum += 6;

// Group B: June 11-21
allMatches.push(...generateGroupMatches("B", matchNum, "2026-06-11"));
matchNum += 6;

// Group C: June 12-22
allMatches.push(...generateGroupMatches("C", matchNum, "2026-06-12"));
matchNum += 6;

// Group D: June 12-22
allMatches.push(...generateGroupMatches("D", matchNum, "2026-06-12"));
matchNum += 6;

// Group E: June 13-23
allMatches.push(...generateGroupMatches("E", matchNum, "2026-06-13"));
matchNum += 6;

// Group F: June 13-23
allMatches.push(...generateGroupMatches("F", matchNum, "2026-06-13"));
matchNum += 6;

// Group G: June 14-24
allMatches.push(...generateGroupMatches("G", matchNum, "2026-06-14"));
matchNum += 6;

// Group H: June 14-24
allMatches.push(...generateGroupMatches("H", matchNum, "2026-06-14"));
matchNum += 6;

// Group I: June 15-25
allMatches.push(...generateGroupMatches("I", matchNum, "2026-06-15"));
matchNum += 6;

// Group J: June 15-25
allMatches.push(...generateGroupMatches("J", matchNum, "2026-06-15"));
matchNum += 6;

// Group K: June 16-26
allMatches.push(...generateGroupMatches("K", matchNum, "2026-06-16"));
matchNum += 6;

// Group L: June 16-26
allMatches.push(...generateGroupMatches("L", matchNum, "2026-06-16"));
matchNum += 6;

// Round of 32: June 28 - July 1
// 1A vs 3C/D/E/F
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1A", teamBName: "3C/D/E/F", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-28", matchTime: "12:00",
  stadium: "AT&T Stadium", city: "Arlington, TX, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1C vs 3A/B/E/F
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1C", teamBName: "3A/B/E/F", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-28", matchTime: "15:00",
  stadium: "SoFi Stadium", city: "Los Angeles, CA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1E vs 3A/B/C/D
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1E", teamBName: "3A/B/C/D", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-28", matchTime: "18:00",
  stadium: "Lumen Field", city: "Seattle, WA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1G vs 3E/F/I/J
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1G", teamBName: "3E/F/I/J", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-29", matchTime: "12:00",
  stadium: "Levi's Stadium", city: "San Francisco, CA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1I vs 3G/H/J/K
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1I", teamBName: "3G/H/J/K", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-29", matchTime: "15:00",
  stadium: "BC Place", city: "Vancouver, Canada", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1K vs 3H/I/J/L
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1K", teamBName: "3H/I/J/L", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-29", matchTime: "18:00",
  stadium: "BMO Field", city: "Toronto, Canada", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1B vs 3D/E/G/H
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1B", teamBName: "3D/E/G/H", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-30", matchTime: "12:00",
  stadium: "Mercedes-Benz Stadium", city: "Atlanta, GA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1D vs 3B/C/F/G
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1D", teamBName: "3B/C/F/G", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-30", matchTime: "15:00",
  stadium: "Hard Rock Stadium", city: "Miami, FL, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1F vs 3A/C/D/H
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1F", teamBName: "3A/C/D/H", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-06-30", matchTime: "18:00",
  stadium: "NRG Stadium", city: "Houston, TX, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1H vs 3B/D/F/I
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1H", teamBName: "3B/D/F/I", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-01", matchTime: "12:00",
  stadium: "Gillette Stadium", city: "Boston, MA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1J vs 3A/E/G/K
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1J", teamBName: "3A/E/G/K", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-01", matchTime: "15:00",
  stadium: "Lincoln Financial Field", city: "Philadelphia, PA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 1L vs 3C/E/H/I
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "1L", teamBName: "3C/E/H/I", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-01", matchTime: "18:00",
  stadium: "Arrowhead Stadium", city: "Kansas City, MO, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 2A vs 2B
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "2A", teamBName: "2B", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-02", matchTime: "15:00",
  stadium: "Estadio Azteca", city: "Mexico City, Mexico", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 2C vs 2D
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "2C", teamBName: "2D", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-02", matchTime: "18:00",
  stadium: "AT&T Stadium", city: "Arlington, TX, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 2E vs 2F
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "2E", teamBName: "2F", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-03", matchTime: "15:00",
  stadium: "SoFi Stadium", city: "Los Angeles, CA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 2G vs 2H
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "2G", teamBName: "2H", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-03", matchTime: "18:00",
  stadium: "MetLife Stadium", city: "New York, NJ, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 2I vs 2J
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "2I", teamBName: "2J", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-03", matchTime: "21:00",
  stadium: "Hard Rock Stadium", city: "Miami, FL, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// 2K vs 2L
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_32",
  teamAName: "2K", teamBName: "2L", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-03", matchTime: "12:00",
  stadium: "Levi's Stadium", city: "San Francisco, CA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// Round of 16: July 4-7
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W49", teamBName: "W50", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-04", matchTime: "15:00",
  stadium: "Mercedes-Benz Stadium", city: "Atlanta, GA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W53", teamBName: "W54", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-04", matchTime: "18:00",
  stadium: "AT&T Stadium", city: "Arlington, TX, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W51", teamBName: "W52", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-05", matchTime: "15:00",
  stadium: "Lumen Field", city: "Seattle, WA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W55", teamBName: "W56", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-05", matchTime: "18:00",
  stadium: "BC Place", city: "Vancouver, Canada", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W57", teamBName: "W58", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-06", matchTime: "15:00",
  stadium: "MetLife Stadium", city: "New York, NJ, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W59", teamBName: "W60", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-06", matchTime: "18:00",
  stadium: "SoFi Stadium", city: "Los Angeles, CA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W61", teamBName: "W62", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-07", matchTime: "15:00",
  stadium: "Hard Rock Stadium", city: "Miami, FL, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "round_of_16",
  teamAName: "W63", teamBName: "W64", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-07", matchTime: "18:00",
  stadium: "Gillette Stadium", city: "Boston, MA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// Quarterfinals: July 9-11
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "quarterfinal",
  teamAName: "W65", teamBName: "W66", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-09", matchTime: "15:00",
  stadium: "AT&T Stadium", city: "Arlington, TX, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "quarterfinal",
  teamAName: "W67", teamBName: "W68", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-09", matchTime: "18:00",
  stadium: "MetLife Stadium", city: "New York, NJ, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "quarterfinal",
  teamAName: "W69", teamBName: "W70", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-10", matchTime: "15:00",
  stadium: "SoFi Stadium", city: "Los Angeles, CA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "quarterfinal",
  teamAName: "W71", teamBName: "W72", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-11", matchTime: "15:00",
  stadium: "Mercedes-Benz Stadium", city: "Atlanta, GA, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// Semifinals: July 14-15
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "semifinal",
  teamAName: "W73", teamBName: "W74", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-14", matchTime: "15:00",
  stadium: "AT&T Stadium", city: "Arlington, TX, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "semifinal",
  teamAName: "W75", teamBName: "W76", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-15", matchTime: "15:00",
  stadium: "MetLife Stadium", city: "New York, NJ, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// Third Place: July 18
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "third_place",
  teamAName: "L77", teamBName: "L78", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-18", matchTime: "15:00",
  stadium: "Hard Rock Stadium", city: "Miami, FL, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

// Final: July 19
allMatches.push({
  id: matchNum, matchNumber: matchNum, groupName: null, phase: "final",
  teamAName: "W77", teamBName: "W78", teamACode: "TBD", teamBCode: "TBD",
  teamAFlag: "", teamBFlag: "", matchDate: "2026-07-19", matchTime: "15:00",
  stadium: "MetLife Stadium", city: "New York, NJ, USA", scoreA: null, scoreB: null, status: "scheduled",
});
matchNum++;

export function getMatchesByDate(): Record<string, Match[]> {
  const grouped: Record<string, Match[]> = {};
  for (const match of allMatches) {
    if (!grouped[match.matchDate]) grouped[match.matchDate] = [];
    grouped[match.matchDate].push(match);
  }
  return grouped;
}

export function getMatchesByGroup(group: string): Match[] {
  return allMatches.filter((m) => m.groupName === group);
}

export function getMatchesByPhase(phase: string): Match[] {
  return allMatches.filter((m) => m.phase === phase);
}

export const phaseLabels: Record<string, string> = {
  group: "Fase de Grupos",
  round_of_32: "Round of 32",
  round_of_16: "Round of 16",
  quarterfinal: "Cuartos de Final",
  semifinal: "Semifinales",
  third_place: "3er Lugar",
  final: "Final",
};

export const phaseOrder = ["group", "round_of_32", "round_of_16", "quarterfinal", "semifinal", "third_place", "final"];
