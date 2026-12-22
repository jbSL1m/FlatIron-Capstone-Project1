// Hook that fetches this week's picks; returns the data plus loading/error state.
import { usePicks } from '../hooks/usePicks'
// Renders the grid of game cards.
import MatchupGrid from '../components/MatchupGrid'
// Shown while the data is still loading.
import LoadingState from '../components/LoadingState'
// Shown if the data request failed.
import ErrorState from '../components/ErrorState'
// Hook that fetches every game's score from ESPN.
import { useScoreboard } from '../hooks/useLiveGame'

// Maps the raw slate_state value from the API to a friendly heading.
const STATUS_LABELS = {
    upcoming: 'Upcoming Games',
    in_progress: 'Games in Progress',
    final: 'Final',
}

// The home page: shows this week's games, or a loading/error/empty message.
export default function HomePage() {
    // Pull the request results out of the hook.
    // `isPending` is true while loading; `isError` is true if it failed.
    const { data, isPending, isError, refetch } = usePicks();
        // Every game's score and status from ESPN (undefined until it loads).
    const scoreboard = useScoreboard(data)
    // Each early return below shows a different screen, and stops the rest of the page from rendering.
    if (isPending) {
        return <LoadingState message="Loading this week's matchups..." />
    }
    if (isError) {
        // `refetch` lets the user try the request again.
        return (
          <ErrorState message="Failed to load this week's matchups."
           onRetry={refetch}/>
        )
    }
    if (data.picks.length === 0) {
        return <p className="state">No games scheduled this week</p>    
    }
    // Main page content once data is ready.
    return (
        <section>
            <h1 style={{ textAlign: 'center' }}>Week {data.week} Matchups</h1>
            <h3>For more information including live score updates and live win probabilities, click on the desired matchup below.</h3>

            <p className="subtitle">
                {data.season} season ·{" "}
                {/* Look up a friendly label; fall back to the raw value if it's not in STATUS_LABELS. */}
                <span className="status">
                    {STATUS_LABELS[data.slate_state] ?? data.slate_state}
                </span>
            </p>
            {/* Pass the list of picks down to the grid to display. */}
            <MatchupGrid picks={data.picks} scoreboard={scoreboard} />
        </section>
    )
}