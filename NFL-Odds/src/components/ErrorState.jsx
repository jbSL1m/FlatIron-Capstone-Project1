// This component shows a short error message on the page.
export default function ErrorState({ message, onRetry }) {
    return (
        <div className="state state-error">
            <p>{message}</p>
            <button type="button" onClick={() => onRetry()}>
                Try Again
            </button>
        </div>
    )
};