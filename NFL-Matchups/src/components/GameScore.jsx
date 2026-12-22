// Shows the score and game clock. Before kickoff it shows nothing.
export default function GameScore({ game, info }) {
  if (info.state === "pre") return null;

  const isLive = info.state === "in";
  // A postponed game is "over" without being completed, so it has no score to show.
  const hasScore = isLive || info.completed;

  return (
    <div className="panel score">
      <span className="score-team">
        {game.away_team} {hasScore && <strong>{info.awayScore}</strong>}
      </span>
      {/* e.g. "8:42 - 3rd", "Halftime" or "Final". */}
      <span className={isLive ? "score-status score-live" : "score-status"}>
        {info.statusText}
      </span>
      <span className="score-team">
        {hasScore && <strong>{info.homeScore}</strong>} {game.home_team}
      </span>
    </div>
  );
}
