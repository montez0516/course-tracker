import { useState, useEffect } from "react";
import Form from "./Form";
import useForm from "../hooks/useForm";
import { getAssignment, createAssignment, updateAssignment, getCourse } from "../services/api.js";
import { getCourses } from "../services/api.js";
import { formatLocalDateTime } from "../utils/dateUtils.js";
import "../styles/Pages.css";
import "../styles/Forms.css";

function AssignmentForm({ assignmentID, onSubmit }) {
    const [courses, setCourses] = useState([]);
    const [err, setError] = useState("");
    
    const { values, setValues, isSubmitting, error, handleOnChange, handleSubmit, reset } = useForm(
        {
            title: "",
            description: "",
            course: "",
            dueDate: formatLocalDateTime(),
            priority: "medium",
            completed: false
        }, submitAssignment);

    async function submitAssignment(data) {
        let assignment;
        if (assignmentID !== "")
            assignment = await updateAssignment(assignmentID, data);
        else
            assignment = await createAssignment(data);

        onSubmit?.(assignmentID, assignment);
    }

    useEffect(() => {
        async function loadFormData() {
            try {
                const fetchedCourses = await getCourses();
                setCourses(fetchedCourses);

                if (assignmentID) {
                    const info = await getAssignment(assignmentID);

                    setValues({
                        title: info.title,
                        description: info.description ?? "",
                        course: info.course?._id ?? info.course,
                        dueDate: formatLocalDateTime(info.dueDate),
                        priority: info.priority,
                        completed: info.completed
                    });
                }
                else {
                    setValues(prev => ({
                        ...prev,
                        course: fetchedCourses[0]?._id ?? ""
                    }));
                }
            }
            catch (e) {
                setError(
                    e.response?.data?.message ||
                    e.message ||
                    "Failed to load form data"
                );
            }
        }

        loadFormData();
}, [assignmentID, setValues]);

    if(err)
        return <div>{err}</div>

    if(error)
        return <div>{error}</div>

    return (
        <div id="assignment-form" className="page-form">
            <form onSubmit={handleSubmit}>
                <div className="title">
                    <input type="text" name="title" id="title" required onChange={handleOnChange} placeholder="Enter assignment title..." value={values.title} maxLength={150}/>
                </div>
                <div className="description">
                    <textarea name="description" id="description" required onChange={handleOnChange} placeholder="Enter assignment description..." value={values.description} maxLength={1000}></textarea>
                </div>
                <div className="courses">
                    <label htmlFor="courses">Courses</label>
                    <select name="course" id="courses" value={values.course} onChange={handleOnChange} required>
                        <option value="" disabled>Select a course</option>
                        {courses && courses.map((c) => (<option key={c._id} value={c._id} >{c.code}</option>))}
                    </select>
                </div>
                <div className="dueDate">
                    <label htmlFor="dueDate">Due Date</label>
                    <input type="datetime-local" name="dueDate" id="dueDate" onChange={handleOnChange} value={values.dueDate} />
                </div>
                <div className="priority">
                    <label htmlFor="priority">Priority</label>
                    <select name="priority" id="priority" value={values.priority} onChange={handleOnChange}>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div className="completed">
                    <input type="checkbox" name="completed" id="completed" onChange={handleOnChange} checked={values.completed ?? false}/>
                    <label htmlFor="completed">Completed</label>
                </div>
                <button type="submit" disabled={isSubmitting}>Submit</button>
            </form>
        </div>
    )
}

export default AssignmentForm;

