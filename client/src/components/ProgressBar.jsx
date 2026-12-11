function ProgressBar({ title, color, completed, total, hideFooter}) {
    const percentage = total === 0
        ? 0
        : (completed / total) * 100;

    return (
        <div className="progress-container">
            <div className="progress-header">
                <span className="title">{title}</span>
                <span>{Math.round(percentage)}%</span>
            </div>

            <div
                className="progress-track"
                role="progressbar"
                aria-label="Assignment completion"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(percentage)}
            >
                <div
                    className="progress-fill"
                    style={{ width: `${percentage}%` , backgroundColor:color}}
                />
            </div>
            {!hideFooter && (
                <span className="progress-caption">
                    {completed} of {total} assignments completed
                </span>
            )}
        </div>
    );
}

export default ProgressBar;