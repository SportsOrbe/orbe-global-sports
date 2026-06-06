// ============================================================
// 48 World Cup 2026 teams — ALL CONFIRMED
// December 5, 2025 draw + March 2026 playoffs completed
// FIFA World Cup 2026™ · Canada · Mexico · United States
// ============================================================
// Flags from: https://flagcdn.com/w80/{code}.png

export interface Team {
  name: string;
  code: string;
  isoCode: string;
  groupName: string;
  confederation: string;
}

export const worldCupTeams: Team[] = [
  // ===================== GRUPO A =====================
  { name: "South Africa",       code: "RSA", isoCode: "za",  groupName: "A", confederation: "CAF" },
  { name: "Mexico",             code: "MEX", isoCode: "mx",  groupName: "A", confederation: "CONCACAF" },
  { name: "Czechia",            code: "CZE", isoCode: "cz",  groupName: "A", confederation: "UEFA" },
  { name: "South Korea",        code: "KOR", isoCode: "kr",  groupName: "A", confederation: "AFC" },

  // ===================== GRUPO B =====================
  { name: "Qatar",              code: "QAT", isoCode: "qa",  groupName: "B", confederation: "AFC" },
  { name: "Switzerland",        code: "SUI", isoCode: "ch",  groupName: "B", confederation: "UEFA" },
  { name: "Bosnia & Herz.",     code: "BIH", isoCode: "ba",  groupName: "B", confederation: "UEFA" },
  { name: "Canada",             code: "CAN", isoCode: "ca",  groupName: "B", confederation: "CONCACAF" },

  // ===================== GRUPO C =====================
  { name: "Haiti",              code: "HAI", isoCode: "ht",  groupName: "C", confederation: "CONCACAF" },
  { name: "Scotland",           code: "SCO", isoCode: "gb-sct", groupName: "C", confederation: "UEFA" },
  { name: "Brazil",             code: "BRA", isoCode: "br",  groupName: "C", confederation: "CONMEBOL" },
  { name: "Morocco",            code: "MAR", isoCode: "ma",  groupName: "C", confederation: "CAF" },

  // ===================== GRUPO D =====================
  { name: "Australia",          code: "AUS", isoCode: "au",  groupName: "D", confederation: "AFC" },
  { name: "United States",      code: "USA", isoCode: "us",  groupName: "D", confederation: "CONCACAF" },
  { name: "Turkey",             code: "TUR", isoCode: "tr",  groupName: "D", confederation: "UEFA" },
  { name: "Paraguay",           code: "PAR", isoCode: "py",  groupName: "D", confederation: "CONMEBOL" },

  // ===================== GRUPO E =====================
  { name: "Ivory Coast",        code: "CIV", isoCode: "ci",  groupName: "E", confederation: "CAF" },
  { name: "Ecuador",            code: "ECU", isoCode: "ec",  groupName: "E", confederation: "CONMEBOL" },
  { name: "Curacao",            code: "CUW", isoCode: "cw",  groupName: "E", confederation: "CONCACAF" },
  { name: "Germany",            code: "GER", isoCode: "de",  groupName: "E", confederation: "UEFA" },

  // ===================== GRUPO F =====================
  { name: "Netherlands",        code: "NED", isoCode: "nl",  groupName: "F", confederation: "UEFA" },
  { name: "Japan",              code: "JPN", isoCode: "jp",  groupName: "F", confederation: "AFC" },
  { name: "Sweden",             code: "SWE", isoCode: "se",  groupName: "F", confederation: "UEFA" },
  { name: "Tunisia",            code: "TUN", isoCode: "tn",  groupName: "F", confederation: "CAF" },

  // ===================== GRUPO G =====================
  { name: "Egypt",              code: "EGY", isoCode: "eg",  groupName: "G", confederation: "CAF" },
  { name: "Iran",               code: "IRN", isoCode: "ir",  groupName: "G", confederation: "AFC" },
  { name: "New Zealand",        code: "NZL", isoCode: "nz",  groupName: "G", confederation: "OFC" },
  { name: "Belgium",            code: "BEL", isoCode: "be",  groupName: "G", confederation: "UEFA" },

  // ===================== GRUPO H =====================
  { name: "Cape Verde",         code: "CPV", isoCode: "cv",  groupName: "H", confederation: "CAF" },
  { name: "Saudi Arabia",       code: "KSA", isoCode: "sa",  groupName: "H", confederation: "AFC" },
  { name: "Uruguay",            code: "URU", isoCode: "uy",  groupName: "H", confederation: "CONMEBOL" },
  { name: "Spain",              code: "ESP", isoCode: "es",  groupName: "H", confederation: "UEFA" },

  // ===================== GRUPO I =====================
  { name: "Norway",             code: "NOR", isoCode: "no",  groupName: "I", confederation: "UEFA" },
  { name: "Senegal",            code: "SEN", isoCode: "sn",  groupName: "I", confederation: "CAF" },
  { name: "Iraq",               code: "IRQ", isoCode: "iq",  groupName: "I", confederation: "AFC" },
  { name: "France",             code: "FRA", isoCode: "fr",  groupName: "I", confederation: "UEFA" },

  // ===================== GRUPO J =====================
  { name: "Jordan",             code: "JOR", isoCode: "jo",  groupName: "J", confederation: "AFC" },
  { name: "Algeria",            code: "ALG", isoCode: "dz",  groupName: "J", confederation: "CAF" },
  { name: "Austria",            code: "AUT", isoCode: "at",  groupName: "J", confederation: "UEFA" },
  { name: "Argentina",          code: "ARG", isoCode: "ar",  groupName: "J", confederation: "CONMEBOL" },

  // ===================== GRUPO K =====================
  { name: "Portugal",           code: "POR", isoCode: "pt",  groupName: "K", confederation: "UEFA" },
  { name: "DR Congo",           code: "COD", isoCode: "cd",  groupName: "K", confederation: "CAF" },
  { name: "Uzbekistan",         code: "UZB", isoCode: "uz",  groupName: "K", confederation: "AFC" },
  { name: "Colombia",           code: "COL", isoCode: "co",  groupName: "K", confederation: "CONMEBOL" },

  // ===================== GRUPO L =====================
  { name: "Ghana",              code: "GHA", isoCode: "gh",  groupName: "L", confederation: "CAF" },
  { name: "Panama",             code: "PAN", isoCode: "pa",  groupName: "L", confederation: "CONCACAF" },
  { name: "Croatia",            code: "CRO", isoCode: "hr",  groupName: "L", confederation: "UEFA" },
  { name: "England",            code: "ENG", isoCode: "gb-eng", groupName: "L", confederation: "UEFA" },
];

// ============ PLAYOFF HISTORY (for reference) ============
export const playoffHistory = {
  uefa: {
    A: { winner: "Bosnia & Herz.", final: "Bosnia & Herz. 1-1 (4-1p) Italy" },
    B: { winner: "Sweden", final: "Sweden 3-2 Poland" },
    C: { winner: "Turkey", final: "Turkey 1-0 Kosovo" },
    D: { winner: "Czechia", final: "Czechia 2-2 (3-1p) Denmark" },
  },
  intercontinental: {
    1: { winner: "DR Congo", final: "DR Congo 1-0 Jamaica" },
    2: { winner: "Iraq", final: "Iraq 2-1 Bolivia" },
  },
};

// ============ UTILITIES ============
export function getTeamsByGroup(): Record<string, Team[]> {
  const groups: Record<string, Team[]> = {};
  for (const team of worldCupTeams) {
    if (!groups[team.groupName]) groups[team.groupName] = [];
    groups[team.groupName].push(team);
  }
  return groups;
}

export function getGroupTeams(group: string): Team[] {
  return worldCupTeams.filter((t) => t.groupName === group);
}

export function getTeamByCode(code: string): Team | undefined {
  return worldCupTeams.find((t) => t.code === code);
}

export function getTeamByName(name: string): Team | undefined {
  return worldCupTeams.find((t) => t.name === name);
}

export const groupLetters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];

export function getFlagUrl(isoCode: string, size: number = 80): string {
  return `https://flagcdn.com/w${size}/${isoCode}.png`;
}
