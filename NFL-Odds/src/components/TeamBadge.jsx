// This component displays a short team name and optionally marks it as a pick.
export default function TeamBadge({ abbr, isPick = false}) {
    return (
        // Use the extra "team-pick" style only when isPick is true.
        <span className={isPick ? "team team-pick" : "team"}>
            {/* abbr holds the team's short label, such as "NYG". */}
            {abbr}
            {/* The && operator adds the "Pick" label only for a picked team. */}
            {isPick && <span className="pick-tag">Pick</span>}
        </span>
    )
};