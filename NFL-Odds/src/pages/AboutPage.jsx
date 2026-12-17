export default function AboutPage() {
    return (
        <section className= "about">
            <h1>About NFL Matchups</h1> 
            <p>
                NFL Matchups shows every game in the current NFL week.
                A prediction model provides insights on which team is likely to 
                win and how confident it is in that prediction along with the expected point margin.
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