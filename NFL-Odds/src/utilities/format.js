// Utility functions for formatting data related to NFL odds and picks

// Turns a decimal confidence (like 0.83) into a percentage string (like "83%")
export function formatConfidence(confidence) {
    // Multiply by 100 to convert 0.83 to 83, then round to a whole number
    return `${Math.round(confidence * 100)}%`
}

// Builds a short sentence like "DEN by 13.1" from a pick object
export function formatMargin(pick) {
    // The margin is stored from the home team's point of view, so flip its sign when the away team is picked
    const margin =
        pick.pick_side === "AWAY" ? -pick.predicted_margin : pick.predicted_margin

    // Math.abs drops the minus sign, and toFixed(1) keeps exactly one decimal place
        return `${pick.pick_team} by ${Math.abs(margin).toFixed(1)}`
}

// Converts an ISO date string (like "2026-12-06T21:05:00+00:00") into a readable kickoff time
export function formatKickoff(isoDate) {
    // Intl.DateTimeFormat formats dates for the user's locale; undefined means "use the browser's language"
    return new Intl.DateTimeFormat(undefined, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit"
    }).format(new Date(isoDate));
}