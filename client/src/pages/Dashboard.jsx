import { use, useEffect, useState } from "react";
import { getAssignments, getCourses } from "../services/api";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";
import AssignmentFeed from "../components/AssignmentFeed";
import "../styles/Dashboard.css";
import icon from "../assets/dark/edit.svg";
import { isPastDate } from "../utils/dateUtils";

function Dashboard() {
    const [courses, setCourses] = useState([]);
    const [assignments, setAssignments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        (async () => {
            try{
                const [fetchedCourses, fetchedAssignments] = await Promise.all([getCourses(), getAssignments()])

                setCourses(fetchedCourses);
                setAssignments(fetchedAssignments);
            }
            catch(e)
            {
                setError(e.response?.data?.message || e?.message || "Failed to get courses and assignments");
            }
            finally{
                setIsLoading(false);
            }

        })();
    }, [])

    const getCourseAssigments = (id) => {
        return assignments.filter((a) => a.course._id == id);
    }

    const completedCount = assignments.reduce((total, a) => total + (a.completed ? 1 : 0), 0);
    const pendingCount = assignments.length - completedCount;
    const upcomingAssignments = assignments
    .filter(a => !a.completed && !isPastDate(a.dueDate))
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    const overdueAssignments = assignments
        .filter(a => !a.completed && isPastDate(a.dueDate))
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));

    if(isLoading)
        return <p>Loading...</p>

    if(error)
        return <p>{error}</p>

    return (
        <div id="dashboard" className="page">
            <div className="stat-grid">
                <StatCard title="Total Courses" quantity={courses.length}/>
                <StatCard title="Total Assignments" quantity={assignments.length}/>
                <StatCard title="Pending Assignments" quantity={pendingCount}/>
                <StatCard title="Completed Assignments" quantity={completedCount}/>
            </div>
            <div id="dashboard-progress">
                <ProgressBar title="Assignment Progress" completed={completedCount} total={assignments.length} />
            </div>
            <div id="dashboard-feed">
                <AssignmentFeed className="upcoming-feed" title={"Upcoming Assignments"} assignments={upcomingAssignments} />
                <AssignmentFeed className="overdue-feed" title={"Overdue Assignments"} assignments={overdueAssignments} />
            </div>
            <div id="dashboard-course-progress">
                <div className="title">
                    Progress by course
                </div>
                <div className="courses">
                    {courses.map((c) => {
                        const courseAssignments = getCourseAssigments(c._id);
                        return (<ProgressBar title={c.code} color={c.color} completed={courseAssignments.reduce((total, a) => total + (a.completed ? 1 : 0), 0)} total={courseAssignments.length}/>)
                        })}
                </div>
            </div>
        </div>
    )
}

export default Dashboard;
