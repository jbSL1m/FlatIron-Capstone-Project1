// The bottom half of a finished game's card: a "Final" tag,
// the score, and how the model's pick did.

// pick = the game from NoPunt (team abbreviations and the model's pick)
// info = the same game from ESPN's scoreboard (scores arrive as text, e.g. "24")
export default function FinalScore({ pick, info }) {
    // Number() turns the text "24" into the number 24, so the scores can be compared.
    const awayScore = Number(info.awayScore)
    const homeScore = Number(info.homeScore)

    // Work out the winner. Equal scores mean a tie, so winner stays null ("nobody").
    let winner = null
    if (awayScore > homeScore) winner = pick.away_team
    if (homeScore > awayScore) winner = pick.home_team

    // "let" (instead of const) because these may change just below.
    // Start by assuming a tie...
    let outcome = 'Tie'
    let outcomeClass = 'outcome-tie'
    // ...then check the model's pick against the winner.
    if (winner === pick.pick_team) {
        outcome = 'Pick correct'
        outcomeClass = 'outcome-correct'
    } else if (winner) {
        outcome = 'Pick missed'
        outcomeClass = 'outcome-missed'
    }

    return (
        <div className="final">
            <span className="final-tag">Final</span>

            <p className="final-score">
                {/* The winning side gets the class "final-winner", which makes it bold. */}
                <span className={winner === pick.away_team ? 'final-winner' : ''}>
                    {pick.away_team} {awayScore}
                </span>
                {' – '}
                <span className={winner === pick.home_team ? 'final-winner' : ''}>
                    {homeScore} {pick.home_team}
                </span>
            </p>

            {/* Two classes: "outcome" for the size, plus a color class. */}
            <p className={`outcome ${outcomeClass}`}>{outcome}</p>
        </div>
    )
}