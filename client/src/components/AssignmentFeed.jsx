import FeedCard from "./FeedCard";

function AssignmentFeed({className, title, assignments})
{
    return (
        <div className={`assignment-feed ${className}`}>
            <div className="feed-title">
                {title}
            </div>
            <div className="feed-list">
                {assignments.length == 0 ? <p>No {title}</p> : 
                assignments.map((a) => (<FeedCard key={a._id} assignment={a} />)
                )}
            </div>
        </div>
    )
}

export default AssignmentFeed;