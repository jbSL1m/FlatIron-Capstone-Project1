// API functions for ESPN's public data: team records, scores, stadiums and TV channels

import { TEAMS } from "../utilities/teams"

const STANDINGS_URL = "https://site.api.espn.com/apis/v2/sports/football/nfl/standings"
const SCOREBOARD_URL = "https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard"

// Asks ESPN for a page of data and throws an error if the request fails
async function fetchJson(url) {
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error(`ESPN API error ${response.status}`)
    }
    return await response.json()
}

// Returns an object of records keyed by NoPunt's abbreviations, e.g.
// { KC: { overall: "9-4", home: "5-0", road: "4-4", streak: "L1" }, ... }
export async function fetchTeamRecords() {
    const data = await fetchJson(STANDINGS_URL)

    // ESPN splits the teams into two conferences (AFC and NFC); flatMap joins them into one list
    const entries = data.children.flatMap((conference) => conference.standings.entries)

    // Build a lookup by ESPN's abbreviation, in lowercase to match the "espn" values in teams.js
    const byEspnName = {}
    for (const entry of entries) {
        // Each stat has a type; find the one we want and return its text
        const getStat = (type) => entry.stats.find((stat) => stat.type === type)?.displayValue
        byEspnName[entry.team.abbreviation.toLowerCase()] = {
            overall: getStat("total"),
            home: getStat("home"),
            road: getStat("road"),
            streak: getStat("streak")
        }
    }

    // Switch to NoPunt's abbreviations, because a few differ (LA vs. lar, WAS vs. wsh)
    const records = {}
    for (const [abbr, team] of Object.entries(TEAMS)) {
        records[abbr] = byEspnName[team.espn]
    }
    return records
}

// Returns a list with the score, status, stadium and TV channel of every game in one week
export async function fetchScoreboard(season, week) {
    // seasontype=2 means the regular season, the only part NoPunt makes picks for
    const data = await fetchJson(`${SCOREBOARD_URL}?dates=${season}&seasontype=2&week=${week}`)

    return data.events.map((event) => {
        const game = event.competitions[0]
        const home = game.competitors.find((team) => team.homeAway === "home")
        const away = game.competitors.find((team) => team.homeAway === "away")
        const { state, completed, shortDetail } = game.status.type
        const city = [game.venue?.address?.city, game.venue?.address?.state].filter(Boolean).join(", ")

        return {
            homeEspn: home.team.abbreviation.toLowerCase(),
            awayEspn: away.team.abbreviation.toLowerCase(),
            homeScore: home.score,
            awayScore: away.score,
            kickoff: event.date,
            state,       // "pre" (not started), "in" (being played) or "post" (over)
            completed,   // false if the game was postponed or canceled
            statusText: shortDetail, // e.g. "8:42 - 3rd", "Halftime" or "Final"
            stadium: game.venue?.fullName,
            city,
            tv: (game.broadcasts ?? []).flatMap((broadcast) => broadcast.names).join(", ")
        }
    })
}
