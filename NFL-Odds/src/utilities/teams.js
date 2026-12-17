// src/utilities/teams.js
// A lookup table: team abbreviation -> full name and logo image address.
// NoPunt doesn't send logos, so the app keeps this list itself.

// Every ESPN logo address starts with this. Only the file name at the end changes.
const ESPN_LOGOS = "https://a.espncdn.com/i/teamlogos/nfl/500";

// An object used like a dictionary: look up a team with TEAMS["KC"].
// The key (left) is the abbreviation NoPunt uses.
// "espn" is ESPN's file name for that team's logo. Most are just the
// abbreviation in lowercase; LA (Rams) and WAS (Commanders) are different.
export const TEAMS = {
  ARI: { name: "Arizona Cardinals", espn: "ari" },
  ATL: { name: "Atlanta Falcons", espn: "atl" },
  BAL: { name: "Baltimore Ravens", espn: "bal" },
  BUF: { name: "Buffalo Bills", espn: "buf" },
  CAR: { name: "Carolina Panthers", espn: "car" },
  CHI: { name: "Chicago Bears", espn: "chi" },
  CIN: { name: "Cincinnati Bengals", espn: "cin" },
  CLE: { name: "Cleveland Browns", espn: "cle" },
  DAL: { name: "Dallas Cowboys", espn: "dal" },
  DEN: { name: "Denver Broncos", espn: "den" },
  DET: { name: "Detroit Lions", espn: "det" },
  GB:  { name: "Green Bay Packers", espn: "gb" },
  HOU: { name: "Houston Texans", espn: "hou" },
  IND: { name: "Indianapolis Colts", espn: "ind" },
  JAX: { name: "Jacksonville Jaguars", espn: "jax" },
  KC:  { name: "Kansas City Chiefs", espn: "kc" },
  LA:  { name: "Los Angeles Rams", espn: "lar" },
  LAC: { name: "Los Angeles Chargers", espn: "lac" },
  LV:  { name: "Las Vegas Raiders", espn: "lv" },
  MIA: { name: "Miami Dolphins", espn: "mia" },
  MIN: { name: "Minnesota Vikings", espn: "min" },
  NE:  { name: "New England Patriots", espn: "ne" },
  NO:  { name: "New Orleans Saints", espn: "no" },
  NYG: { name: "New York Giants", espn: "nyg" },
  NYJ: { name: "New York Jets", espn: "nyj" },
  PHI: { name: "Philadelphia Eagles", espn: "phi" },
  PIT: { name: "Pittsburgh Steelers", espn: "pit" },
  SEA: { name: "Seattle Seahawks", espn: "sea" },
  SF:  { name: "San Francisco 49ers", espn: "sf" },
  TB:  { name: "Tampa Bay Buccaneers", espn: "tb" },
  TEN: { name: "Tennessee Titans", espn: "ten" },
  WAS: { name: "Washington Commanders", espn: "wsh" },
};

// getTeam("KC") returns:
// { abbr: "KC", name: "Kansas City Chiefs", logo: "https://a.espncdn.com/.../kc.png" }
export function getTeam(abbr) {
  // Look the team up. If the abbreviation isn't in the list, team is undefined.
  const team = TEAMS[abbr];

  return {
    abbr,
    // If we don't know the team, fall back to showing the abbreviation.
    name: team?.name ?? abbr,
    // If we don't know the team, there's no logo (null = "nothing").
    logo: team ? `${ESPN_LOGOS}/${team.espn}.png` : null,
  };
}