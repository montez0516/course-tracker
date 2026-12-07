import { useState, useEffect } from "react";
import { createCourse, updateCourse, getCourse } from "../services/api";
import { create } from "axios";


function CourseForm({ courseID, onSubmit }) {
    const [courseInfo, setCourseInfo] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [tempInfo, setTempInfo] = useState({});
    useEffect(() => {
        if (courseID) {
            (async () => {
                try {
                    const info = await getCourse(courseID);
                    setCourseInfo(info);
                    setTempInfo(info);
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

    const handleFormSubmit = async () => {
        try {
            let course = undefined;
            if (courseInfo._id)
                course = await updateCourse(courseInfo._id, tempInfo);
            else
                course = await createCourse(tempInfo);
            onSubmit(courseInfo._id, course);
        }
        catch (e) {
            setError(e.response?.data?.message || "Failed to create course");
        }
    }

    if (isLoading)
        return <h1>Loading...</h1>;

    if (error)
        return <p>{error}</p>;

    return (
        <div id="course-form" className="page-form">
            <div className="template-card">
                <div className="top" style={{ backgroundColor: courseInfo.color || "lightgrey" }}></div>
                <div className="bottom">
                    <div className="form-info">
                        <div className="name">
                            <input type="text" name="course-name" id="course-name" placeholder="Enter Course Name..." maxLength={100} value={tempInfo.name} onChange={(e) => { setTempInfo(prev => ({ ...prev, name: e.target.value })) }} />
                        </div>
                        <div className="code">
                            <input type="text" name="course-code" id="course-code" placeholder="Enter Course Code..." maxLength={20} value={tempInfo.code} onChange={(e) => { setTempInfo(prev => ({ ...prev, code: e.target.value })) }} />
                        </div>
                        <div className="instructor">
                            <input type="text" name="course-instructor" id="course-instructor" placeholder="Enter Course Instructor Name..." maxLength={100} value={tempInfo.instructor} onChange={(e) => { setTempInfo(prev => ({ ...prev, instructor: e.target.value })) }} />
                        </div>
                    </div>
                    <div className="form-submit">
                        <button type="submit" onClick={handleFormSubmit}>{courseInfo._id ? <span>Change Course</span> : <span>Create Course</span>}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CourseForm;