// The Matchup page: shows one game, chosen by the ID in the web address.

import { Link, useParams } from "react-router-dom";
import { useMatchup } from "../hooks/usePicks";
import PickDetail from "../components/PickDetail";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import { formatKickoff } from "../utilities/format";
import TeamBadge from "../components/TeamBadge";

export default function MatchupPage() {
  // useParams reads the placeholders from the route "/matchup/:gameId".
  // For /matchup/2026_14_KC_BUF, gameId is "2026_14_KC_BUF".
  const { gameId } = useParams();

  // Get the one game with that ID, plus the loading/error status.
  // If you came from the Home page, the data is already cached, so no new download.
  const { game, isPending, isError, refetch } = useMatchup(gameId);

  // 1. Still downloading.
  if (isPending) {
    return <LoadingState message="Loading matchup…" />;
  }

  // 2. Download failed.
  if (isError) {
    return (
      <ErrorState message="Couldn't load this matchup." onRetry={refetch} />
    );
  }

  // 3. Data loaded, but no game has this ID (e.g. an old link from last week).
  //    "!game" means "game is empty / undefined".
  if (!game) {
    return (
      <section>
        <h1>Matchup not found</h1>
        <p>This game isn't in this week's slate.</p>
        <Link to="/">← All matchups</Link>
      </section>
    );
  }

  // 4. Normal case: show the game.
  return (
    <section>
      {/* Link back to the list of all games. */}
      <Link to="/" className="back">
        ← All matchups
      </Link>

      {/* Both teams with 72px logos and full names. */}
      <h1 className="matchup-title">
        <TeamBadge abbr={game.away_team} size={72} showName />
        <span className="at">@</span>
        <TeamBadge abbr={game.home_team} size={72} showName />
      </h1>

      <p className="subtitle">{formatKickoff(game.kickoff_at)}</p>

      {/* The five fields: away, home, pick, confidence, predicted margin. */}
      <PickDetail pick={game} />
    </section>
  );
}