import "./ProgressBar.css";

type ProgressBarProps = {
    current: number;
    total: number;
};

function ProgressBar({ current, total }: ProgressBarProps) {
    const percentage = total > 0 ? (current / total) * 100 : 0;

    return (
        <div className="progress-bar-container">
            <div
                className="progress-bar-fill"
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
}

export default ProgressBar;
