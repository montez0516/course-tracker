import { useState, useEffect } from "react";
import { getCourses } from "../services/api";
import CourseCard from "../components/CourseCard";
import CourseForm from "../components/CourseForm";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    let courseID = "";
    useEffect(() => {
        (async () => {

            try {
                const _courses = await getCourses();
                setCourses(_courses);
            }
            catch (e) {
                setError(
                    e.response?.data?.message || "Failed to retrieve courses"
                );
            }
            finally {
                setIsLoading(false);
            }
        })();
    }, [])

    if (isLoading) {
        return <h1>Loading...</h1>;
    }

    if (error) {
        return <h1>{error}</h1>;
    }

    return (
        <div id="courses">
            <div id="page-header">
                <span>Courses</span>
                <div id="form-button" onClick={() => setShowForm(!showForm)}>{showForm ? <span>Cancel</span> : <span>+ Add Course</span>}</div>
            </div>
            {showForm ? <CourseForm courseID={courseID} /> : (
                <div id="courses-grid">
                    {courses.map((obj) => (
                        <CourseCard key={obj._id} name={obj.name} code={obj.code} color={obj.color} />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Courses;
