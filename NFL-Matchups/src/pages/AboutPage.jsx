export default function AboutPage() {
    return (
        <section className= "about">
            <h1 style={{ textAlign: 'center' }}>About NFL Matchups</h1> 
            <p>
                NFL Matchups shows every game in the current NFL week. On the Home page you can select which matchup you would like more information about.
                You will then be taken to a detailed view of that matchup to include: Live score updates, live win probabilities, and other relevant game information.                
            </p>

            <p>
                Predictions come from the free public API at{" "}
                <a href="https://www.nopunt.com" target="_blank" rel="noreferrer">
                    No Punt
                </a>
                . The data refreshes about every 5 minutes.
            </p>

            <p className="note">
                Note: Predictions are for informational purposes only and should not be used for betting decisions.
            </p>
        </section>   
    );
}