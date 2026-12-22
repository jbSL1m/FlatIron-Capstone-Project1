// Navigation bar component for the NFL Odds application

// NavLink is React Router's version of an <a> link. It changes pages without
// reloading the whole browser window, and it adds an "active" class to the
// link that matches the current URL so we can style it differently.
import { NavLink } from "react-router-dom";

// A component is a reusable piece of UI. This function returns the JSX
// (HTML-like markup) that describes what the navigation bar looks like.
export default function NavBar() {
    return (
        // <header> is a semantic HTML tag for the top section of the page.
        // className is how React says "class" (class is a reserved word in JavaScript).
        <header className="navbar">
            {/* The brand link always goes to the home page ("/"). */}
            <NavLink to="/" className="brand">
                NFL Matchups
            </NavLink>
            {/* <nav> groups the links that move the user between pages. */}
            <nav>
                {/* "end" means this link is only "active" on an exact match of "/".
                    Without it, Home would also look active on every other page,
                    since every URL starts with "/". */}
                <NavLink to="/" end>
                    Home
                </NavLink>
                {/* Sends the user to the /about page. */}
                <NavLink to="/about">About</NavLink>
            </nav>
        </header>
    )
}

