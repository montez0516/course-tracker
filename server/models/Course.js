import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            maxlength: 100,
            trim: true
        },
        code: {
            type: String,
            required: true,
            maxlength: 20,
            trim: true
        },
        instructor: {
            type: String,
            maxlength: 100
        },
        color: {
            type: String,
            default: "#3498db",
            match: /^#[0-9a-fA-F]{6}$/
        }
    },
    {
        timestamps: true
    }
);

const Course = mongoose.model("Course", CourseSchema);

export default Course;