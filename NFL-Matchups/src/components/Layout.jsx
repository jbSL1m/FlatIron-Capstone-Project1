// Layout component for the NFL Odds application

// Outlet is a placeholder from React Router. Each page's content is drawn
// wherever <Outlet /> appears, so this layout wraps every page in the same frame.
import { Outlet } from "react-router-dom";

import NavBar from "./NavBar";

// A layout is a component that holds the parts shared by every page
// (navigation bar, footer) and leaves a slot for the page itself.
export default function Layout() {
    return (
        <div className="app">
            {/* The navigation bar appears at the top of every page. */}
            <NavBar />
            {/* The page-specific content (chosen by the URL) is rendered here. */}
            <main className="container">
                <Outlet />
            </main>
            {/* target="_blank" opens the link in a new tab. rel="noreferrer" is a
                security and privacy measure that stops the new page from seeing
                where the visitor came from. */}
            <footer className="footer">
                Picks from {" "}
                <a href="https://www.nopunt.com" target="_blank" rel="noreferrer">
                    NoPunt
                </a>
                . For Entertainment only. Scores and Logos provided by ESPN. 
                <p>Developed By Johnny Belmonte Version 1.0</p>
            </footer>
        </div>
    )
}

//test