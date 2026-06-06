import { getDb } from "../api/queries/connection";
import { teams, matches } from "./schema";

// 48 teams in 12 groups (A-L) - World Cup 2026
const worldCupTeams = [
  // Group A
  { name: "Mexico", code: "MEX", groupName: "A", confederation: "CONCACAF", flag: "🇲🇽", fifaRank: 15 },
  { name: "South Africa", code: "RSA", groupName: "A", confederation: "CAF", flag: "🇿🇦", fifaRank: 57 },
  { name: "South Korea", code: "KOR", groupName: "A", confederation: "AFC", flag: "🇰🇷", fifaRank: 23 },
  { name: "Czech Republic", code: "CZE", groupName: "A", confederation: "UEFA", flag: "🇨🇿", fifaRank: 30 },
  // Group B
  { name: "Canada", code: "CAN", groupName: "B", confederation: "CONCACAF", flag: "🇨🇦", fifaRank: 48 },
  { name: "Bosnia & Herz.", code: "BIH", groupName: "B", confederation: "UEFA", flag: "🇧🇦", fifaRank: 63 },
  { name: "Qatar", code: "QAT", groupName: "B", confederation: "AFC", flag: "🇶🇦", fifaRank: 58 },
  { name: "Switzerland", code: "SUI", groupName: "B", confederation: "UEFA", flag: "🇨🇭", fifaRank: 19 },
  // Group C
  { name: "Brazil", code: "BRA", groupName: "C", confederation: "CONMEBOL", flag: "🇧🇷", fifaRank: 5 },
  { name: "Morocco", code: "MAR", groupName: "C", confederation: "CAF", flag: "🇲🇦", fifaRank: 14 },
  { name: "Haiti", code: "HAI", groupName: "C", confederation: "CONCACAF", flag: "🇭🇹", fifaRank: 89 },
  { name: "Scotland", code: "SCO", groupName: "C", confederation: "UEFA", flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", fifaRank: 44 },
  // Group D
  { name: "United States", code: "USA", groupName: "D", confederation: "CONCACAF", flag: "🇺🇸", fifaRank: 13 },
  { name: "Paraguay", code: "PAR", groupName: "D", confederation: "CONMEBOL", flag: "🇵🇾", fifaRank: 48 },
  { name: "Australia", code: "AUS", groupName: "D", confederation: "AFC", flag: "🇦🇺", fifaRank: 24 },
  { name: "Turkey", code: "TUR", groupName: "D", confederation: "UEFA", flag: "🇹🇷", fifaRank: 35 },
  // Group E
  { name: "Germany", code: "GER", groupName: "E", confederation: "UEFA", flag: "🇩🇪", fifaRank: 16 },
  { name: "Curacao", code: "CUW", groupName: "E", confederation: "CONCACAF", flag: "🇨🇼", fifaRank: 82 },
  { name: "Ivory Coast", code: "CIV", groupName: "E", confederation: "CAF", flag: "🇨🇮", fifaRank: 51 },
  { name: "Ecuador", code: "ECU", groupName: "E", confederation: "CONMEBOL", flag: "🇪🇨", fifaRank: 31 },
  // Group F
  { name: "Netherlands", code: "NED", groupName: "F", confederation: "UEFA", flag: "🇳🇱", fifaRank: 7 },
  { name: "Japan", code: "JPN", groupName: "F", confederation: "AFC", flag: "🇯🇵", fifaRank: 18 },
  { name: "Sweden", code: "SWE", groupName: "F", confederation: "UEFA", flag: "🇸🇪", fifaRank: 27 },
  { name: "Tunisia", code: "TUN", groupName: "F", confederation: "CAF", flag: "🇹🇳", fifaRank: 41 },
  // Group G
  { name: "Belgium", code: "BEL", groupName: "G", confederation: "UEFA", flag: "🇧🇪", fifaRank: 4 },
  { name: "Egypt", code: "EGY", groupName: "G", confederation: "CAF", flag: "🇪🇬", fifaRank: 36 },
  { name: "Iran", code: "IRN", groupName: "G", confederation: "AFC", flag: "🇮🇷", fifaRank: 21 },
  { name: "New Zealand", code: "NZL", groupName: "G", confederation: "OFC", flag: "🇳🇿", fifaRank: 104 },
  // Group H
  { name: "Spain", code: "ESP", groupName: "H", confederation: "UEFA", flag: "🇪🇸", fifaRank: 3 },
  { name: "Cape Verde", code: "CPV", groupName: "H", confederation: "CAF", flag: "🇨🇻", fifaRank: 73 },
  { name: "Saudi Arabia", code: "KSA", groupName: "H", confederation: "AFC", flag: "🇸🇦", fifaRank: 56 },
  { name: "Uruguay", code: "URU", groupName: "H", confederation: "CONMEBOL", flag: "🇺🇾", fifaRank: 11 },
  // Group I
  { name: "France", code: "FRA", groupName: "I", confederation: "UEFA", flag: "🇫🇷", fifaRank: 2 },
  { name: "Senegal", code: "SEN", groupName: "I", confederation: "CAF", flag: "🇸🇳", fifaRank: 20 },
  { name: "Iraq", code: "IRQ", groupName: "I", confederation: "AFC", flag: "🇮🇶", fifaRank: 63 },
  { name: "Norway", code: "NOR", groupName: "I", confederation: "UEFA", flag: "🇳🇴", fifaRank: 43 },
  // Group J
  { name: "Argentina", code: "ARG", groupName: "J", confederation: "CONMEBOL", flag: "🇦🇷", fifaRank: 1 },
  { name: "Algeria", code: "ALG", groupName: "J", confederation: "CAF", flag: "🇩🇿", fifaRank: 34 },
  { name: "Austria", code: "AUT", groupName: "J", confederation: "UEFA", flag: "🇦🇹", fifaRank: 25 },
  { name: "Jordan", code: "JOR", groupName: "J", confederation: "AFC", flag: "🇯🇴", fifaRank: 71 },
  // Group K
  { name: "Portugal", code: "POR", groupName: "K", confederation: "UEFA", flag: "🇵🇹", fifaRank: 6 },
  { name: "DR Congo", code: "COD", groupName: "K", confederation: "CAF", flag: "🇨🇩", fifaRank: 60 },
  { name: "Uzbekistan", code: "UZB", groupName: "K", confederation: "AFC", flag: "🇺🇿", fifaRank: 68 },
  { name: "Colombia", code: "COL", groupName: "K", confederation: "CONMEBOL", flag: "🇨🇴", fifaRank: 9 },
  // Group L
  { name: "England", code: "ENG", groupName: "L", confederation: "UEFA", flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", fifaRank: 5 },
  { name: "Croatia", code: "CRO", groupName: "L", confederation: "UEFA", flag: "🇭🇷", fifaRank: 10 },
  { name: "Ghana", code: "GHA", groupName: "L", confederation: "CAF", flag: "🇬🇭", fifaRank: 68 },
  { name: "Panama", code: "PAN", groupName: "L", confederation: "CONCACAF", flag: "🇵🇦", fifaRank: 43 },
];

// Stadiums for World Cup 2026
const stadiums = [
  { name: "Estadio Azteca", city: "Mexico City" },
  { name: "AT&T Stadium", city: "Arlington" },
  { name: "SoFi Stadium", city: "Los Angeles" },
  { name: "MetLife Stadium", city: "New York" },
  { name: "Hard Rock Stadium", city: "Miami" },
  { name: "Levi's Stadium", city: "San Francisco" },
  { name: "Lumen Field", city: "Seattle" },
  { name: "Mercedes-Benz Stadium", city: "Atlanta" },
  { name: "BC Place", city: "Vancouver" },
  { name: "BMO Field", city: "Toronto" },
  { name: "Estadio Akron", city: "Guadalajara" },
  { name: "Estadio BBVA", city: "Monterrey" },
  { name: "NRG Stadium", city: "Houston" },
  { name: "Gillette Stadium", city: "Boston" },
  { name: "Lincoln Financial Field", city: "Philadelphia" },
  { name: "Soldier Field", city: "Chicago" },
];

function generateGroupMatches(
  groupName: string,
  teamACode: string,
  teamAName: string,
  teamBCode: string,
  teamBName: string,
  teamCCode: string,
  teamCName: string,
  teamDCode: string,
  teamDName: string,
  startMatchNum: number,
  baseDate: string
) {
  const m = [];
  // Match 1: A vs B
  m.push({
    matchNumber: startMatchNum,
    groupName,
    phase: "group" as const,
    teamAId: null, teamBId: null,
    teamAName, teamBName,
    teamACode, teamBCode,
    matchDate: new Date(baseDate),
    matchTime: "13:00:00",
    stadium: stadiums[startMatchNum % stadiums.length].name,
    city: stadiums[startMatchNum % stadiums.length].city,
  });
  // Match 2: C vs D
  m.push({
    matchNumber: startMatchNum + 1,
    groupName,
    phase: "group" as const,
    teamAId: null, teamBId: null,
    teamAName: teamCName, teamBName: teamDName,
    teamACode: teamCCode, teamBCode: teamDCode,
    matchDate: new Date(baseDate),
    matchTime: "16:00:00",
    stadium: stadiums[(startMatchNum + 1) % stadiums.length].name,
    city: stadiums[(startMatchNum + 1) % stadiums.length].city,
  });
  // Match 3: A vs C
  m.push({
    matchNumber: startMatchNum + 2,
    groupName,
    phase: "group" as const,
    teamAId: null, teamBId: null,
    teamAName, teamBName: teamCName,
    teamACode, teamBCode: teamCCode,
    matchDate: new Date(new Date(baseDate).getTime() + 4 * 24 * 60 * 60 * 1000),
    matchTime: "13:00:00",
    stadium: stadiums[(startMatchNum + 2) % stadiums.length].name,
    city: stadiums[(startMatchNum + 2) % stadiums.length].city,
  });
  // Match 4: B vs D
  m.push({
    matchNumber: startMatchNum + 3,
    groupName,
    phase: "group" as const,
    teamAId: null, teamBId: null,
    teamAName: teamBName, teamBName: teamDName,
    teamACode: teamBCode, teamBCode: teamDCode,
    matchDate: new Date(new Date(baseDate).getTime() + 4 * 24 * 60 * 60 * 1000),
    matchTime: "16:00:00",
    stadium: stadiums[(startMatchNum + 3) % stadiums.length].name,
    city: stadiums[(startMatchNum + 3) % stadiums.length].city,
  });
  // Match 5: A vs D
  m.push({
    matchNumber: startMatchNum + 4,
    groupName,
    phase: "group" as const,
    teamAId: null, teamBId: null,
    teamAName, teamBName: teamDName,
    teamACode, teamBCode: teamDCode,
    matchDate: new Date(new Date(baseDate).getTime() + 8 * 24 * 60 * 60 * 1000),
    matchTime: "15:00:00",
    stadium: stadiums[(startMatchNum + 4) % stadiums.length].name,
    city: stadiums[(startMatchNum + 4) % stadiums.length].city,
  });
  // Match 6: B vs C
  m.push({
    matchNumber: startMatchNum + 5,
    groupName,
    phase: "group" as const,
    teamAId: null, teamBId: null,
    teamAName: teamBName, teamBName: teamCName,
    teamACode: teamBCode, teamBCode: teamCCode,
    matchDate: new Date(new Date(baseDate).getTime() + 8 * 24 * 60 * 60 * 1000),
    matchTime: "15:00:00",
    stadium: stadiums[(startMatchNum + 5) % stadiums.length].name,
    city: stadiums[(startMatchNum + 5) % stadiums.length].city,
  });
  return m;
}

async function seed() {
  const db = getDb();
  console.log("Seeding teams...");

  // Clear existing data
  await db.delete(matches);
  await db.delete(teams);

  // Insert teams
  for (const team of worldCupTeams) {
    await db.insert(teams).values(team);
  }
  console.log(`Inserted ${worldCupTeams.length} teams`);

  // Generate group matches
  const groups = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"] as const;
  let matchNum = 1;
  const allMatches = [];

  const groupStartDates = [
    "2026-06-11", "2026-06-12", "2026-06-13", "2026-06-14",
    "2026-06-15", "2026-06-16", "2026-06-17", "2026-06-18",
    "2026-06-19", "2026-06-20", "2026-06-21", "2026-06-22",
  ];

  for (let g = 0; g < groups.length; g++) {
    const groupTeams = worldCupTeams.filter((t) => t.groupName === groups[g]);
    if (groupTeams.length !== 4) {
      console.error(`Group ${groups[g]} has ${groupTeams.length} teams!`);
      continue;
    }
    const m = generateGroupMatches(
      groups[g],
      groupTeams[0].code, groupTeams[0].name,
      groupTeams[1].code, groupTeams[1].name,
      groupTeams[2].code, groupTeams[2].name,
      groupTeams[3].code, groupTeams[3].name,
      matchNum,
      groupStartDates[g]
    );
    allMatches.push(...m);
    matchNum += 6;
  }

  // Add knockout placeholder matches (Round of 32)
  for (let i = 0; i < 16; i++) {
    allMatches.push({
      matchNumber: matchNum++,
      groupName: null,
      phase: "round_of_32" as const,
      teamAId: null, teamBId: null,
      teamAName: `1${String.fromCharCode(65 + Math.floor(i / 2))}`,
      teamBName: `3${String.fromCharCode(65 + ((i + 2) % 12))}`,
      teamACode: "TBD", teamBCode: "TBD",
      matchDate: new Date(`2026-06-${28 + Math.floor(i / 4)}`),
      matchTime: `${13 + (i % 3) * 3}:00:00`,
      stadium: stadiums[i % stadiums.length].name,
      city: stadiums[i % stadiums.length].city,
    });
  }

  // Round of 16
  for (let i = 0; i < 8; i++) {
    allMatches.push({
      matchNumber: matchNum++,
      groupName: null,
      phase: "round_of_16" as const,
      teamAId: null, teamBId: null,
      teamAName: `W${73 + i * 2}`,
      teamBName: `W${74 + i * 2}`,
      teamACode: "TBD", teamBCode: "TBD",
      matchDate: new Date(`2026-07-${3 + Math.floor(i / 2)}`),
      matchTime: `${13 + (i % 2) * 4}:00:00`,
      stadium: stadiums[i % stadiums.length].name,
      city: stadiums[i % stadiums.length].city,
    });
  }

  // Quarterfinals
  for (let i = 0; i < 4; i++) {
    allMatches.push({
      matchNumber: matchNum++,
      groupName: null,
      phase: "quarterfinal" as const,
      teamAId: null, teamBId: null,
      teamAName: `W${89 + i * 2}`,
      teamBName: `W${90 + i * 2}`,
      teamACode: "TBD", teamBCode: "TBD",
      matchDate: new Date(`2026-07-${8 + i}`),
      matchTime: `${15 + (i % 2) * 4}:00:00`,
      stadium: stadiums[i % stadiums.length].name,
      city: stadiums[i % stadiums.length].city,
    });
  }

  // Semifinals
  for (let i = 0; i < 2; i++) {
    allMatches.push({
      matchNumber: matchNum++,
      groupName: null,
      phase: "semifinal" as const,
      teamAId: null, teamBId: null,
      teamAName: `W${93 + i * 2}`,
      teamBName: `W${94 + i * 2}`,
      teamACode: "TBD", teamBCode: "TBD",
      matchDate: new Date(`2026-07-${14 + i}`),
      matchTime: "15:00:00",
      stadium: stadiums[i % stadiums.length].name,
      city: stadiums[i % stadiums.length].city,
    });
  }

  // Third place
  allMatches.push({
    matchNumber: matchNum++,
    groupName: null,
    phase: "third_place" as const,
    teamAId: null, teamBId: null,
    teamAName: "L97", teamBName: "L98",
    teamACode: "TBD", teamBCode: "TBD",
    matchDate: new Date("2026-07-18"),
    matchTime: "15:00:00",
    stadium: "Hard Rock Stadium",
    city: "Miami",
  });

  // Final
  allMatches.push({
    matchNumber: matchNum,
    groupName: null,
    phase: "final" as const,
    teamAId: null, teamBId: null,
    teamAName: "W97", teamBName: "W98",
    teamACode: "TBD", teamBCode: "TBD",
    matchDate: new Date("2026-07-19"),
    matchTime: "15:00:00",
    stadium: "MetLife Stadium",
    city: "New York",
  });

  // Insert all matches
  for (const match of allMatches) {
    await db.insert(matches).values(match);
  }
  console.log(`Inserted ${allMatches.length} matches`);
  console.log("Seed complete!");
}

seed().catch(console.error);
