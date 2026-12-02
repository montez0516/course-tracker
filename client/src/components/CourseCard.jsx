function CourseCard(props) {
    return (
        <div className="course-card" style={{ backgroundColor: props.color }}>
            <div>
                <span>{props.name}</span>
            </div>
            <div>
                <span>{props.code}</span>
            </div>
        </div>
    )
}

export default CourseCard;