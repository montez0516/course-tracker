
function FeedCard({assignment})
{
    return (
        <div className="feed-card">
            <div className="bar" style={{backgroundColor:assignment.course?.color}}></div>
            <div className="card-info">
                <div className="left">
                    <div className="title">{assignment.title}</div>
                    <div className="course">
                    {assignment.course?.name}
                    {" · "}
                    <span className="priority">
                        {assignment.priority} Priority
                    </span>
                    </div>
                </div>
                <div className="right">
                {new Date(assignment.dueDate).toLocaleString()}    
                </div>    
            </div>       
        </div>
    )
}

export default FeedCard;