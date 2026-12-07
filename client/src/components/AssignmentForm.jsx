import { useState } from "react";
import Form from "./Form";

function AssignmentForm({ assignmentID, handleFormSubmit }) {
    const [assignmentInfo, setAssignmentInfo] = useState({});

    const handleFormChange = (e, key) => {
        setAssignmentInfo((prev) => ({ ...prev, [key]: e.target.value }));
        console.log(assignmentInfo);
    }

    return (
        <div id="assignment-form" className="page-form">
            <div className="template-card">
                <div className="top"></div>
                <div className="bottom">
                    <Form onSubmit={(e) => e.preventDefault()}>

                    </Form>
                </div>
            </div>
        </div>
    )
}

export default AssignmentForm;

