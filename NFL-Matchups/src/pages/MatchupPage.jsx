// The Matchup page: shows one game, chosen by the ID in the web address.

import { Link, useParams } from "react-router-dom";
import { useMatchup } from "../hooks/usePicks";
import { useTeamRecords } from "../hooks/useTeamRecords";
import { useGameInfo, useLiveWinProbability } from "../hooks/useLiveGame";
import PickDetail from "../components/PickDetail";
import GameScore from "../components/GameScore";
import LiveWinProbability from "../components/LiveWinProbability";
import TeamRecords from "../components/TeamRecords";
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
  const { data: slate, game, isPending, isError, refetch } = useMatchup(gameId);

  // The rest are extras: if one is still loading or its download fails,
  // the page shows without it.
  const { data: records } = useTeamRecords();
  // Score, stadium and TV channel.
  const info = useGameInfo(slate, game);
  // Only downloaded while the game is being played.
  const isLive = info?.state === "in";
  const liveGame = useLiveWinProbability(gameId, isLive);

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

      {/* Both teams with 72px logos, full names and win-loss records. */}
      <h1 className="matchup-title">
        <TeamBadge abbr={game.away_team} size={72} showName record={records?.[game.away_team]?.overall} />
        <span className="at">@</span>
        <TeamBadge abbr={game.home_team} size={72} showName record={records?.[game.home_team]?.overall} />
      </h1>

      <p className="subtitle">{formatKickoff(game.kickoff_at)}</p>

      {/* The score, once the game has started. */}
      {info && <GameScore game={game} info={info} />}

      {/* Both teams' chances of winning, only while the game is being played. */}
      {isLive && liveGame && (
        <LiveWinProbability game={game} homeChance={liveGame.home_wp} />
      )}

      {/* Teams, stadium, TV channel and the model's pick. */}
      <PickDetail pick={game} info={info} />

      {/* Home record, road record and current streak. */}
      {records && <TeamRecords game={game} records={records} />}
    </section>
  );
}