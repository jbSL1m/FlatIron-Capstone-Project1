// Shows a team's logo and its abbreviation (or full name).
// If it's the model's pick, it's highlighted and gets a "Pick" tag.

// useState lets a component remember a value that can change, and redraws
// the component when it does.
import { useState } from "react";
import { getTeam } from "../utilities/teams";

// Props:
//   abbr     - team abbreviation from the API, e.g. "KC"
//   isPick   - true if this is the model's pick (default false)
//   size     - logo width and height in pixels (default 40)
//   showName - true to show "Kansas City Chiefs" instead of "KC" (default false)
//   record   - win-loss record to show under the name, e.g. "9-4" (optional)
export default function TeamBadge({ abbr, isPick = false, size = 40, showName = false, record }) {
  // Get the full name and logo address for this team.
  const team = getTeam(abbr);

  // logoFailed starts as false. Calling setLogoFailed(true) changes it
  // and makes React redraw this badge without the broken image.
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <span className={isPick ? "team team-pick" : "team"}>
      {/* Only draw the image if we have an address and it hasn't failed. */}
      {team.logo && !logoFailed && (
        <img
          src={team.logo}
          // Empty alt text: the team name is written right next to the logo,
          // so screen readers don't need to read it twice.
          alt=""
          width={size}
          height={size}
          // Only download the image when it's about to scroll into view.
          loading="lazy"
          // If the image can't load, remember that and fall back to text only.
          onError={() => setLogoFailed(true)}
        />
      )}

      {/* The full name or the abbreviation, depending on showName. */}
      <span>
        {showName ? team.name : team.abbr}
        {record && <span className="team-record">{record}</span>}
      </span>

      {isPick && <span className="pick-tag">Pick</span>}
    </span>
  );
}