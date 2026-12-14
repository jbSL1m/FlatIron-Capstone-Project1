import { Link } from 'react-router-dom'
import TeamBadge from './TeamBadge'
import ConfidenceBar from './ConfidenceBar'
import { formatKickoff } from '../utils/format'

export default function MatchupCard({ pick }) {
    return (
        <Link to={`/matchup/${pick.game_id}`} className="card">
            <div className="card-teams">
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
            <p className="kickoff">
                {formatKickoff(pick.kickoff)}
            </p>
            <ConfidenceBar value={pick.confidence} />
        </Link>
    )
}