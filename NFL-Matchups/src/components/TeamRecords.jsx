import { formatStreak } from "../utilities/format";

// A small table comparing both teams' home record, road record and current streak.
export default function TeamRecords({ game, records }) {
  return (
    <div className="panel">
      <h2>Team records</h2>
      <table className="records">
        <thead>
          <tr>
            <th scope="col">Team</th>
            <th scope="col">Home</th>
            <th scope="col">Road</th>
            <th scope="col">Streak</th>
          </tr>
        </thead>
        <tbody>
          {/* One row per team, away team first. */}
          {[game.away_team, game.home_team].map((abbr) => (
            <tr key={abbr}>
              <th scope="row">{abbr}</th>
              <td>{records[abbr]?.home ?? "–"}</td>
              <td>{records[abbr]?.road ?? "–"}</td>
              <td>{formatStreak(records[abbr]?.streak)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
