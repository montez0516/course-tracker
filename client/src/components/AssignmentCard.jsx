import { useState, useEffect } from "react";


function AssignmentCard({ course, title, description, dueDate, priority, completed, onClick }) {


    return (
        <div className="assignment-card">
            <div className="left">
                <div className="top">
                    <span className={completed && "completed"}>{title}</span>
                    <div className="description">
                        <span>{description}</span>
                    </div>
                </div>
                <div className="bottom">
                    <span>{course.code}</span>
                    |
                    <span>{new Date(dueDate).toLocaleString()}</span>
                </div>
            </div>
            <div className="right"></div>
        </div>
    )
}

export default AssignmentCard;