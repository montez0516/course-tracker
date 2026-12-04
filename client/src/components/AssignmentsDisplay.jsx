import { useState, useEffect } from "react";
import { getAssignments } from "../services/api";
import Grid from "./Grid";
import AssignmentCard from "./AssignmentCard";

function AssignmentsDisplay() {
    const [assignments, setAssignments] = useState([]);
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

    return (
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
                    />
                ))}
            </Grid>
        </div>
    )
}

export default AssignmentsDisplay;