// Card component used for each game in the grid.
import MatchupCard from './MatchupCard'
// Matches a NoPunt game to its game in ESPN's scoreboard.
import { findGame } from '../hooks/useLiveGame'

// Displays a list of game picks as a grid of cards, earliest kickoff first.
// picks      = an array of pick objects (one per game)
// scoreboard = every game's score from ESPN (undefined until it loads)
export default function MatchupGrid({ picks, scoreboard }) {
    // Copy the array with [...picks] so we don't reorder the original,
    // then sort by kickoff time (converted to Date objects for comparison).
    const sorted = [...picks].sort((a, b) => new Date(a.kickoff_at) - new Date(b.kickoff_at))
    return (
        <div className="grid">
            {/* Make one MatchupCard per pick, and hand it that game's ESPN info. */}
            {sorted.map((pick) => (
                <MatchupCard
                    key={pick.game_id}
                    pick={pick}
                    info={findGame(scoreboard, pick)}
                />
            ))}
        </div>
    )
}