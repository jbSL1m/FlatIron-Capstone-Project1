import { useQuery } from "@tanstack/react-query"
import { fetchTeamRecords } from "../api/espn"

// react-query hook for fetching every team's win-loss record from ESPN
export function useTeamRecords() {
    return useQuery({
        queryKey: ["teamRecords"],
        queryFn: fetchTeamRecords,
        staleTime: 1000 * 60 * 5, // 5 minutes
        refetchOnWindowFocus: false,
        retry: 2
    });
}
