import CourseOptions from "./CourseOptions";

function CourseCard({ name, code, instructor, color, onEdit, onDelete }) {
    return (
        <div className="course-card" style={{ backgroundColor: color }}>
            <div className="left">

                <div className="top">
                    <span>{name}</span>
                </div>
                <div className="bottom">
                    <span>{code}</span>
                    {instructor && (<span>{instructor}</span>)}
                </div>
            </div>
            <div className="right">
                <CourseOptions onEdit={onEdit} onDelete={onDelete} />
            </div>
        </div>
    )
}

export default CourseCard;