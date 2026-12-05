// API functions for NoPunt service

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