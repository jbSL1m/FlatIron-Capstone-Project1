import { Link } from 'react-router-dom'
import TeamBadge from './TeamBadge'
import ConfidenceBar from './ConfidenceBar'
import FinalScore from './FinalScore'
// Helper that turns the kickoff timestamp into a readable date/time string.
import { formatKickoff } from '../utilities/format'

// A clickable card summarizing one game and the model's pick.
// pick = the game from NoPunt (teams, kickoff, pick, confidence)
// info = the same game from ESPN's scoreboard (undefined until it loads)
export default function MatchupCard({ pick, info }) {
    // Final = the game is over AND was actually played.
    // (A postponed game is also "post", but completed is false.)
    const isFinal = info?.state === 'post' && info.completed

    // The whole card is a link; clicking it opens the detail page for this game.
    return (
        <Link to={`/matchup/${pick.game_id}`} className="card">
            {/* Shows the two teams side by side, with "@" between them (away @ home). */}
            <div className="card-teams">
                {/* Each badge is highlighted if this team is the one the model picked. */}
                <TeamBadge
                    abbr={pick.away_team}
                    isPick={pick.pick_team === pick.away_team}
                />
                <span className="at">@</span>
                <TeamBadge
                    abbr={pick.home_team}
                    isPick={pick.pick_team === pick.home_team}
                />
            </div>

            {/* Game over? Show the final score. Otherwise show kickoff and confidence. */}
            {isFinal ? (
                <FinalScore pick={pick} info={info} />
            ) : (
                // <> and </> group two tags without adding an extra box to the page.
                <>
                    <p className="kickoff">{formatKickoff(pick.kickoff_at)}</p>
                    <ConfidenceBar value={pick.confidence} />
                </>
            )}
        </Link>
    )
}