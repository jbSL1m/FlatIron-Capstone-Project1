import { useQuery } from "@tanstack/react-query"
import { fetchSlate } from "../api/nopunt"

// react-query hook for fetching the current slate of picks from NoPunt
export function usePicks() {
    return useQuery({
        queryKey: ["slate", "current"],
        queryFn: fetchSlate,
        staleTime: 1000 * 60 * 5, // 5 minutes
        refetchOnWindowFocus: false,        
        retry: 2
    });
}

// useMatchup hook for fetching matchup data from NoPunt (to be implemented)

export function useMatchup(gameId) {
    const query = usePicks();
    const game = query.data?.picks.find((pick) => pick.game_id === gameId)
    return {...query, game};
}