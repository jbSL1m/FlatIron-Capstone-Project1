// A bar split between the two teams by their current chance of winning.
// `homeChance` is the home team's chance, between 0 and 1.
export default function LiveWinProbability({ game, homeChance }) {
  const homePercent = Math.round(homeChance * 100);
  // Subtracting (instead of rounding twice) makes sure the two add up to 100.
  const awayPercent = 100 - homePercent;

  return (
    <div className="panel">
      <h2>Live win probability</h2>
      <div className="win-labels">
        <span>{game.away_team} {awayPercent}%</span>
        <span>{game.home_team} {homePercent}%</span>
      </div>
      <div className="win-track">
        <div className="win-home" style={{ width: `${homePercent}%` }}></div>
      </div>
    </div>
  );
}
