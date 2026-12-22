// API function for NoPunt service

const BASE_URL = "https://www.nopunt.com/api"

export async function fetchSlate() {
    // ask the API for the current slate of picks and wait for the response
    const response = await fetch(`${BASE_URL}/picks.json`)
    if (!response.ok) {
        throw new Error(`NoPunt API error ${response.status}`)
    }
    // parse the response as JSON and return it
    return await response.json()
}

// Returns the live win probability of every game being played right now (an empty list if none are)
export async function fetchLiveWinProbabilities() {
    const response = await fetch(`${BASE_URL}/live-wp.json`)
    if (!response.ok) {
        throw new Error(`NoPunt API error ${response.status}`)
    }
    const data = await response.json()
    return data.games
}
