import { useState, useEffect } from "react";
import { createCourse, updateCourse, getCourse } from "../services/api";
import useForm from "../hooks/useForm";

function CourseForm({ courseID, onSubmit }) {
    const [isLoading, setIsLoading] = useState(true);
    const [err, setError] = useState("");
    const { values, setValues, isSubmitting, error, handleOnChange, handleSubmit, reset } = useForm(
            {
                name:"",
                code:"",
                instructor:"",
                color:""
            }, submitCourse);
            
    async function submitCourse(data){
            let course;
            if (courseID)
                course = await updateCourse(courseID, data);
            else
                course = await createCourse(data);
            onSubmit?.(courseID, course);
    }
    
    useEffect(() => {
        async function loadFormData() {
            try {
                if (courseID) {
                    const info = await getCourse(courseID);

                    setValues({
                        name:info.name,
                        code:info.code,
                        instructor:info.instructor,
                        color:info.color
                    });
                }
            }
            catch (e) {
                setError(
                    e.response?.data?.message ||
                    e.message ||
                    "Failed to load form data"
                );
            }
            finally{
                setIsLoading(false);
            }
        }

        loadFormData();
    }, []);

        if (isLoading)
            return <h1>Loading...</h1>;
        
        if (error)
            return <p>{error}</p>;

        if(err)
            return <p>{err}</p>
    return (
        <div id="course-form" className="page-form">
            <form onSubmit={handleSubmit}>
                <div className="name">
                    <input type="text" name="name" id="name" placeholder="Enter Course Name..." maxLength={100} required value={values.name} onChange={handleOnChange} />
                </div>
                <div className="code">
                    <input type="text" name="code" id="code" placeholder="Enter Course Code..." maxLength={20} required value={values.code} onChange={handleOnChange} />
                </div>
                <div className="instructor">
                    <input type="text" name="instructor" id="instructor" placeholder="Enter Course Instructor Name..." maxLength={100} value={values.instructor} onChange={handleOnChange} />
                </div>
                <div className="color">
                    <input type="color" name="color" id="color" value={values.color} onChange={handleOnChange}/>
                </div>
                <button type="submit" >{isSubmitting ? "Submitting" : "Submit"}</button>
            </form>
        </div>
    )
}

export default CourseForm;