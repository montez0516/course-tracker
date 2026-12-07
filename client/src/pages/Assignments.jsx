import { useState, useEffect, use } from "react";
import { getAssignments } from "../services/api";
import AssignmentsDisplay from "../components/AssignmentsDisplay";
import AssignmentForm from "../components/AssignmentForm";

import "../styles/Assignments.css";

function Assignments() {
    const [showForm, setShowForm] = useState(false);
    const [assignmentID, setAssignmentID] = useState("");
    return (
        <div id="assignments" className="page">
            <div id="page-header">
                <span>Assignments</span>
                <div id="form-button" onClick={() => { if (showForm) setAssignmentID(""); setShowForm(!showForm) }}>{showForm ? <span>Cancel</span> : <span>+ Add Assignment</span>}</div>
            </div>
            {showForm ? <AssignmentForm assignmentID={assignmentID} /> : <AssignmentsDisplay />}
        </div>
    )
}

export default Assignments;