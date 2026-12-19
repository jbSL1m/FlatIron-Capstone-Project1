import TeamBadge from "./TeamBadge";
import ConfidenceBar from "./ConfidenceBar";
import { formatMargin } from "../utilities/format";

// Props:
//   pick - the game and the model's pick, from NoPunt
//   info - stadium and TV channel, from ESPN (undefined until it loads)
export default function PickDetail({ pick, info }) {
  return (
    // <dl> is a "description list": pairs of a label (<dt>) and its value (<dd>).
    <dl className="detail">
      <dt>Away team</dt>
      <dd>{pick.away_team}</dd>

      <dt>Home team</dt>
      <dd>{pick.home_team}</dd>

      {/* <>...</> groups a label and value without adding an extra element. */}
      {info?.stadium && (
        <>
          <dt>Stadium</dt>
          <dd>
            {info.stadium}
            {info.city && <span className="city">{info.city}</span>}
          </dd>
        </>
      )}

      {info?.tv && (
        <>
          <dt>TV channel</dt>
          <dd>{info.tv}</dd>
        </>
      )}

      <dt>Model pick</dt>
      <dd>
        {/* Writing just isPick is shorthand for isPick={true}. */}
        <TeamBadge abbr={pick.pick_team} isPick />
      </dd>

      <dt>Confidence</dt>
      <dd>
        <ConfidenceBar value={pick.confidence} />
      </dd>

      <dt>Predicted margin</dt>
      {/* e.g. "BUF by 2.5" (see formatMargin in format.js). */}
      <dd>{formatMargin(pick)}</dd>
    </dl>
  );
}