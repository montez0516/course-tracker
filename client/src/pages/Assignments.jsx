import { useState, useEffect } from "react";
import { getAssignments } from "../services/api";
import AssignmentsDisplay from "../components/AssignmentsDisplay";
import "../styles/assignments.css";

function Assignments() {
    return (
        <div id="assignments" className="page">
            <div id="page-header">Assignments</div>
            <AssignmentsDisplay />
        </div>
    )
}

export default Assignments;