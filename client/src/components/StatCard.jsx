function StatCard({title, quantity})
{
    return (
        <div className="stat-card">
            <div className="top">
                <span className="stat-title">{title}</span>
            </div>
            <div className="bottom">
                <span>{quantity}</span>
            </div>
        </div>
    )
}

export default StatCard;