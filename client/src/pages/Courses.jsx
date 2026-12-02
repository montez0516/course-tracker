import { useState, useEffect } from "react";
import { getCourses } from "../services/api";
import CourseCard from "../components/CourseCard";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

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

    if (courses.length === 0) {
        return <h1>No courses found</h1>;
    }

    return (
        <div id="courses">
            <div id="page-header">Courses</div>
            <div id="courses-grid">
                {courses.map((obj) => (
                    <CourseCard key={obj._id} name={obj.name} code={obj.code} color={obj.color} />
                ))}
            </div>
        </div>
    )
}

export default Courses;
