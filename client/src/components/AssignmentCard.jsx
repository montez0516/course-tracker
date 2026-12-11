import CardOptions from "./CardOptions";

function AssignmentCard({ course, title, description, dueDate, priority, completed, onEdit, onDelete }) {


    return (
        <div className="card" style={{backgroundColor:course.color || ""}}>
            <div className="left">
                <div className="top">
                    <span className={completed && "completed"}>{title}</span>
                    <div className="description">
                        <span>{description}</span>
                    </div>
                </div>
                <div className="bottom">
                    <span>{course.name}</span>
                    {course.instructor && (
                        <>
                        ·
                        <span>{course.instructor}</span>
                        </>
                    )}
                    |
                    <span className="dueDate">{new Date(dueDate).toLocaleString()}</span>
                </div>
            </div>
            <div className="right">
                <CardOptions onEdit={onEdit} onDelete={onDelete}/>
            </div>
        </div>
    )
}

export default AssignmentCard;