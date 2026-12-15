import { Link } from 'react-router-dom'
import TeamBadge from './TeamBadge'
import ConfidenceBar from './ConfidenceBar'
// Helper that turns the kickoff timestamp into a readable date/time string.
import { formatKickoff } from '../utilities/format'

// A clickable card summarizing one game and the model's pick.
// `pick` is an object describing the game (teams, kickoff, pick, confidence).
export default function MatchupCard({ pick }) {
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
                <span className="at"></span>
                <TeamBadge
                    abbr={pick.home_team}
                    isPick={pick.pick_team === pick.home_team}
                />

            </div>
            {/* Game start time, formatted for display. */}
            <p className="kickoff">
                {formatKickoff(pick.kickoff_at)}
            </p>
            {/* Bar showing how confident the model is in its pick. */}
            <ConfidenceBar value={pick.confidence} />
        </Link>
    )
}