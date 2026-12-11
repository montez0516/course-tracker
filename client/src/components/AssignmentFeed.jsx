function AssignmentFeed({uoFlag, assignments})
{
    return (
        <div className="assignment-feed">
            <div>
                {uoFlag ? "Upcoming Assignments" : "Overdue Assignments"}
            </div>

        </div>
    )
}

export default AssignmentFeed;