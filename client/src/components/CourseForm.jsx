import { useState, useEffect } from "react";
import { createCourse, updateCourse, getCourse } from "../services/api";


function CourseForm({ courseID }) {
    const [courseInfo, setCourseInfo] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (courseID) {
            (async () => {
                try {
                    const info = await getCourse(courseID);
                    setCourseInfo(info);
                }
                catch (e) {
                    setError(
                        e.response?.data?.message || "Failed to retrieve course"
                    );
                }
                finally {
                    setIsLoading(false);
                }
            })();
        }
        else {
            setIsLoading(false);
        }
    }, []);

    if (isLoading)
        return <h1>Loading...</h1>;

    if (error)
        return <p>{error}</p>;

    return (
        <div id="course-form">
            <div className="template-card">
                <div className="top" style={{ backgroundColor: courseInfo.color || "lightgrey" }}></div>
                <div className="bottom">
                    <div className="course-info">
                        <div className="name">
                            <input type="text" name="course-name" id="course-name" placeholder="Enter Course Name..." maxLength={100} />
                        </div>
                        <div className="code">
                            <input type="text" name="course-code" id="course-code" placeholder="Enter Course Code..." maxLength={20} />
                        </div>
                        <div className="instructor">
                            <input type="text" name="course-instructor" id="course-instructor" placeholder="Enter Course Instructor Name..." maxLength={100} />
                        </div>
                    </div>
                    <div className="form-submit">
                        <button type="submit">{courseInfo ? <span>Change Course</span> : <span>Create Course</span>}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseForm;