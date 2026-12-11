function StatCard({title, quantity, icon})
{
    return (
        <div className="stat-card">
            <div className="top">
                <span className="stat-title">{title}</span>
                <div className="stat-image">
                    {icon && <img src={icon} alt="stat image" />}    
                </div>
            </div>
            <div className="bottom">
                <span>{quantity}</span>
            </div>
        </div>
    )
}

export default StatCard;