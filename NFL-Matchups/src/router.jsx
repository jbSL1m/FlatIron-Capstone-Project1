// src/router.jsx
// The app's map: which web address shows which page.

import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import MatchupPage from "./pages/MatchupPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";

// This is a named export (no "default"), so other files import it with braces:
// import { router } from "./router";
export const router = createBrowserRouter([
  {
    // Draw Layout (navbar + footer) around every page listed in children.
    element: <Layout />,
    // If something crashes while loading a page, show NotFound instead of a blank screen.
    errorElement: <NotFound />,
    children: [
      // The home address shows the list of all matchups.
      { path: "/", element: <HomePage /> },
      // ":gameId" is a placeholder. /matchup/2026_14_KC_BUF gives gameId = "2026_14_KC_BUF".
      { path: "/matchup/:gameId", element: <MatchupPage /> },
      { path: "/about", element: <AboutPage /> },
      // "*" matches any other address, e.g. a typo in the URL.
      { path: "*", element: <NotFound /> },
    ],
  },
]);