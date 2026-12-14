import { formatConfidence } from '../utils/format'

export default function ConfidenceBar({ value }) {
    const percent = Math.round(value * 100)
    return (
        <div className="confidence">
            <div className="confidence-track">
                <div className="confidence-fill" style={{ width: `${percent}%` }}></div>
            </div>
            <span className="confidence-label">{formatConfidence(value)}</span>
        </div>
    );
}