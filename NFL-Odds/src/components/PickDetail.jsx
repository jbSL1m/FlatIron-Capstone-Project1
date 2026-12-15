import TeamBadge from "./TeamBadge";
import ConfidenceBar from "./ConfidenceBar";
import { formatMargin } from "../utilities/format";

export default function PickDetail({ pick }) {
  return (
    // <dl> is a "description list": pairs of a label (<dt>) and its value (<dd>).
    <dl className="detail">
      <dt>Away team</dt>
      <dd>{pick.away_team}</dd>

      <dt>Home team</dt>
      <dd>{pick.home_team}</dd>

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