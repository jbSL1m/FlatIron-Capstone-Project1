// This component shows a short message while data is loading.
export default function LoadingState({ message = "Loading..." }) {
    // The "state" style controls how the message looks on the page.
    // If no message is passed, "Loading..." is used as the default.
    return <p className="state">{message}</p>
}