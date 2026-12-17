// This page is shown when the user visits a URL that does not exist (404).

import { Link } from 'react-router-dom';


export default function NotFound() {
    return (
        <div>
            {/* Show the error message and explain what happened. */}
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            {/* Link lets the user return home without refreshing the page. */}
            <Link to="/">Go back to the homepage</Link>
        </div>
    );
}