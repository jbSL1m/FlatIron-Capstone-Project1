# NFL Matchups

A React app that shows every game in the current NFL week, along with a
prediction model's pick for each game: which team it expects to win, how
confident it is, and by how many points.

**User goal:** As an NFL fan, I want to see this week's games and the model's
pick for each one, so I can quickly tell who is favored and by how much.

Live site: <https://timely-paprenjak-1730fc.netlify.app/>

## Features

- Home page with a card for every game this week, sorted by kickoff time
- Matchup cards have a light blue background and a 2px black border
- Dark navy navbar with the app name and page links
- Team logos, kickoff times in your own time zone, and a confidence bar
- Click any card to open a Matchup page with the full prediction
- Each team's overall, home and road records and current streak on the Matchup page
- Stadium, TV channel and score on the Matchup page
- Live win probability while a game is being played (the page updates itself)
- About page explaining the app and its data source
- Loading, error and "not found" messages
- Responsive layout: 1 column on phones, up to 3 on wide screens

## Built with

- React (JavaScript) with Vite
- React Router for page routing
- TanStack Query for fetching and caching API data
- Plain CSS for styling

## Setup

You need Node.js (LTS version) installed.

1. Download or clone this repository.
2. Open a terminal in the project folder and install the packages:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the address shown in the terminal (usually http://localhost:5173).

To build the production version into the `dist` folder:

```bash
npm run build
```

## API

This app uses the free NoPunt NFL picks API. No API key is needed.

- Base URL: `https://www.nopunt.com/api`
- Endpoint: `GET /picks.json` returns the current week's games and picks
- Endpoint: `GET /live-wp.json` returns live win probability for games in progress
- Limits: 60 requests per minute; responses are cached for about 5 minutes

Fields used:

| Field | Meaning |
| --- | --- |
| `game_id` | Unique game ID, used in the Matchup page URL |
| `away_team`, `home_team` | Team abbreviations |
| `pick_team` | Team the model picks to win |
| `confidence` | Model's win probability for its pick (0 to 1) |
| `predicted_margin` | Expected point margin, from the home team's side |
| `kickoff` | Game start time (UTC) |
| `season`, `week`, `slate_state` | Shown in the Home page heading |

ESPN's public feeds supply the rest. They need no key, but they are not
officially documented, so they could change. If one is unavailable, the Matchup
page shows without that information.

- Records and streaks: `https://site.api.espn.com/apis/v2/sports/football/nfl/standings`
- Scores, stadiums and TV channels: `https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard`

Team logos are loaded from ESPN's image server
(`https://a.espncdn.com/i/teamlogos/nfl/500/<team>.png`).

## Project structure

```text
src/
  api/         download data from NoPunt and ESPN
  hooks/       usePicks, useTeamRecords, useLiveGame (shared, cached data)
  utils/       formatting helpers and the team/logo list
  components/  reusable pieces (cards, badges, layout)
  pages/       Home, Matchup, About, Not Found
```

## Challenges

- **Predicted margin direction:** the API measures the margin from the home
  team's side, so it had to be flipped when the model picks the away team.
- **Time zones:** kickoff times arrive in UTC; `Intl.DateTimeFormat` converts
  them to each visitor's local time.
- **Sharing data between pages:** TanStack Query caches the API response, so
  moving from Home to a Matchup page doesn't download the data again.
- **Logo names:** a few team abbreviations differ between NoPunt and ESPN
  (for example LA vs. lar, WAS vs. wsh), so the app keeps its own lookup table.
- **Page refresh on the live site:** opening a /matchup/... link directly gave
  a 404 until a `_redirects` file was added for Netlify.

## Known bugs and limitations

- Only the current week is shown; there is no way to browse past weeks.
- If NoPunt renames a field, that information shows as blank.
- Data can be up to 5 minutes old, and live win probability can also lag by about
  5 minutes.
- Logos depend on ESPN's server; if it's unavailable, teams show as text.
- Team logos are NFL trademarks and are used here for learning purposes only.

## Credits

Predictions by NoPunt (nopunt.com). Team logos, records, scores and game
info via ESPN. For entertainment
only; not betting advice.
