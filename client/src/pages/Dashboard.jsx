import { use, useEffect, useState } from "react";
import { getAssignments, getCourses } from "../services/api";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";
import AssignmentFeed from "../components/AssignmentFeed";
import "../styles/Dashboard.css";
import icon from "../assets/dark/edit.svg";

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

    const completedCount = assignments.reduce((total, a) => total + (a.completed ? 1 : 0), 0);
    const pendingCount = assignments.length - completedCount;
    const completionPercentage = assignments.length === 0 ? 0 : (completedCount / assignments.length) * 100;

    if(isLoading)
        return <p>Loading...</p>

    if(error)
        return <p>{error}</p>

    return (
        <div id="dashboard" className="page">
            <div className="stat-grid">
                <StatCard title="Total Courses" quantity={courses.length} icon={icon}/>
                <StatCard title="Total Assignments" quantity={assignments.length} icon={icon}/>
                <StatCard title="Pending Assignments" quantity={pendingCount} icon={icon}/>
                <StatCard title="Completed Assignments" quantity={completedCount} icon={icon}/>
            </div>
            <div id="dashboard-progress">
                <ProgressBar completed={completedCount} total={assignments.length} />
            </div>
            <div id="dashboard-feed">
                <AssignmentFeed uoFlag={true} assignments={assignments} />
                <AssignmentFeed uoFlag={false} assignments={assignments} />
            </div>
        </div>
    )
}

export default Dashboard;
