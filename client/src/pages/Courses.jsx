import { useState, useEffect } from "react";
import { getCourses, deleteCourse } from "../services/api";
import CourseCard from "../components/CourseCard";
import CourseForm from "../components/CourseForm";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [courseID, setCourseID] = useState("");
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
                <div id="form-button" onClick={() => { if (showForm) setCourseID(""); setShowForm(!showForm) }}>{showForm ? <span>Cancel</span> : <span>+ Add Course</span>}</div>
            </div>
            {showForm ? <CourseForm courseID={courseID} onSubmit={(course) => { setCourses(prev => ([...prev, course])); setShowForm(false); }} /> : (
                <div id="courses-grid">
                    {courses.map((obj) => (
                        <CourseCard
                            key={obj._id}
                            name={obj.name}
                            code={obj.code}
                            color={obj.color}
                            onEdit={() => { setCourseID(obj._id); setShowForm(true); }}
                            onDelete={async () => {
                                try {
                                    await deleteCourse(obj._id);
                                    setCourses(courses.filter((c) => c._id != obj._id));
                                }
                                catch (e) {
                                    setError(e.response?.data?.message || "Failed to delete course");
                                }
                            }}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}

export default Courses;
