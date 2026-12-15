// Card component used for each game in the grid.
import MatchupCard from './MatchupCard'

// Displays a list of game picks as a grid of cards, earliest kickoff first.
// `picks` is an array of pick objects (one per game).
export default function MatchupGrid({ picks }) {
    // Copy the array with [...picks] so we don't reorder the original,
    // then sort by kickoff time (converted to Date objects for comparison).
    const sorted = [...picks].sort((a, b) => new Date(a.kickoff_at) - new Date(b.kickoff_at))
    return (
        <div className="grid">
            {/* Make one MatchupCard per pick. `key` helps React track each card. */}
            {sorted.map((pick) => (
                <MatchupCard key={pick.game_id} pick={pick} />
            ))}
        </div>
    )
}