import { useState, useEffect, use } from "react";
import { deleteAssignment, getAssignments } from "../services/api";
import Grid from "../components/Grid";
import AssignmentCard from "../components/AssignmentCard";
import AssignmentForm from "../components/AssignmentForm";

import "../styles/Assignments.css";


function Assignments({showForm, toggleShowForm}) {
    const [assignments, setAssignments] = useState([]);
    const [assignmentID, setAssignmentID] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        (async () => {
            try {
                setAssignments(await getAssignments());
            }
            catch (e) {
                setError(e.response?.data?.message || "Failed to get assignments");
            }
        })();

    }, []);


    if (error)
        return <div>{error}</div>

    const handleAssignmentEvent = (id, assignment) => {
        if(id)
            setAssignments((prev) => prev.map((a) => a._id == id ? assignment : a));
        else
            setAssignments((prev) => [...prev, assignment]);
        toggleShowForm();
        setAssignmentID("");
    }

    return (
        <div id="assignments" className="page">
            {showForm ? <AssignmentForm assignmentID={assignmentID} onSubmit={handleAssignmentEvent}/> : 
            (
                <div id="assignments-display">
                    <Grid>
                        {assignments.map((a) => (
                            <AssignmentCard key={a._id}
                                course={a.course}
                                title={a.title}
                                description={a.description}
                                dueDate={a.dueDate}
                                priority={a.priority}
                                completed={a.completed}
                                onEdit={() => {setAssignmentID(a._id); toggleShowForm();}}
                                onDelete={async () => {
                                    try {
                                        await deleteAssignment(a._id);
                                        setAssignments(assignments.filter((c) => c._id != a._id));
                                    }
                                    catch (e) {
                                        setError(e.response?.data?.message || "Failed to delete course");
                                    }
                                }}
                            />
                        ))}
                    </Grid>
                </div>
            )}
        </div>
    )
}

export default Assignments;