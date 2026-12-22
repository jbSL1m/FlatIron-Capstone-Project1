// Helper that turns a confidence number into a text label (e.g. "72%").
import { formatConfidence } from '../utilities/format'

// A small bar that visually shows how confident the model is.
// `value` is a decimal between 0 and 1 (e.g. 0.72 means 72%).
export default function ConfidenceBar({ value }) {
    // Convert the decimal into a whole-number percentage (0.72 -> 72).
    const percent = Math.round(value * 100)
    return (
        // Outer wrapper for the whole bar and its label.
        <div className="confidence">
            {/* Grey background track that the colored fill sits on top of. */}
            <div className="confidence-track">
                {/* The colored part; its width is set inline to the percentage. */}
                <div className="confidence-fill" style={{ width: `${percent}%` }}></div>
            </div>
            {/* Text label next to the bar, formatted by formatConfidence. */}
            <span className="confidence-label">{formatConfidence(value)}</span>
        </div>
    );
}