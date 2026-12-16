export default function AboutPage() {
    return (
        <section className= "about">
            <h1>About NFL Matchups</h1> 
            <p>
                NFL Matchups shows every game in the current NFL week, along with the 
                team a prediction model picks to win, how confident it is in that pick,
                and by how many points it expects them to win by.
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