import { useState, useEffect } from "react";
import Form from "./Form";
import useForm from "../hooks/useForm";
import { getAssignment, createAssignment, updateAssignment } from "../services/api.js";


function AssignmentForm({ assignmentID, handleFormSubmit }) {
    const [assignmentInfo, setAssignmentInfo] = useState({});
    const { values, isSubmitting, error, handleOnChange, handleSubmit, reset } = useForm(assignmentInfo, submitAssignment);

    async function submitAssignment(data) {
        let assignment;
        if (assignmentID)
            assignment = await updateAssignment(assignmentID, data);
        else
            assignment = await createAssignment(data);

        handleFormSubmit?.(assignment);
    }

    useEffect(() => {
        if (assignmentID) {
            (async () => {
                try {
                    const info = getAssignment(assignmentID);
                    setAssignmentInfo(info);
                }
                catch (e) {
                    console.error(e.response?.data?.message || "Failed to get assignment");
                }

            })();
        }
    }, []);

    return (
        <div id="assignment-form" className="page-form">
            <div className="template-card">
                <div className="top"></div>
                <div className="bottom">
                    <Form onSubmit={handleSubmit}>

                    </Form>
                </div>
            </div>
        </div>
    )
}

export default AssignmentForm;

