import { useQuery } from "@tanstack/react-query"
import { fetchScoreboard } from "../api/espn"
import { fetchLiveWinProbabilities } from "../api/nopunt"
import { TEAMS } from "../utilities/teams"

const SECOND = 1000
const MINUTE = 60 * SECOND

// Finds one NoPunt game in ESPN's list by matching both teams
function findGame(scoreboard, game) {
    return scoreboard?.find((item) =>
        item.homeEspn === TEAMS[game?.home_team]?.espn &&
        item.awayEspn === TEAMS[game?.away_team]?.espn
    )
}

// Decides how long to wait before checking the score again (false = stop checking)
export function getRefreshTime(info) {
    if (!info || info.state === "post") return false
    if (info.state === "in") return 30 * SECOND
    // Not started: check every minute around kickoff, otherwise every 5 minutes
    const untilKickoff = new Date(info.kickoff) - Date.now()
    return untilKickoff < 5 * MINUTE ? MINUTE : 5 * MINUTE
}

// Returns one game's score, status, stadium and TV channel (undefined until it loads)
export function useGameInfo(slate, game) {
    const { data } = useQuery({
        queryKey: ["scoreboard", slate?.season, slate?.week],
        queryFn: () => fetchScoreboard(slate.season, slate.week),
        enabled: Boolean(game), // wait until we know which game to look for
        staleTime: 30 * SECOND,
        refetchInterval: (query) => getRefreshTime(findGame(query.state.data, game)),
        retry: 2
    })
    return findGame(data, game)
}

// Returns one game's live win probability, refreshed every minute while isLive is true
export function useLiveWinProbability(gameId, isLive) {
    const { data } = useQuery({
        queryKey: ["liveWinProbability"],
        queryFn: fetchLiveWinProbabilities,
        enabled: isLive,
        staleTime: 30 * SECOND,
        refetchInterval: MINUTE,
        retry: 2
    })
    return data?.find((item) => item.game_id === gameId)
}
