function CourseCard(props) {
    return (
        <div className="course-card" style={{ backgroundColor: props.color }}>
            <div className="top">
                <span>{props.name}</span>
            </div>
            <div className="bottom">
                <span>{props.code}</span>
            </div>
        </div>
    )
}

export default CourseCard;