import express from "express";
import Course from "../models/Course.js";
import Assignment from "../models/Assignment.js";
import mongoose from "mongoose";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const courses = await Course.find();

        return res.status(200).json(courses);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to retrieve courses" });
    }
});

router.post("/", async (req, res) => {
    try {
        const { name, code, instructor, color } = req.body ?? {};
        const course = await Course.create({
            name,
            code,
            instructor,
            color,
        });

        return res.status(201).json(course);
    } catch (err) {
        if (err.name === "ValidationError" || err.name === "CastError") {
            return res.status(400).json({ message: err.message });
        } else {
            console.error(err);
            return res.status(500).json({ message: "Failed to create course" });
        }

    }
});


router.get("/:id", async (req, res) => {
    try {
        const courseID = req.params.id;

        if (!mongoose.isObjectIdOrHexString(courseID))
            return res.status(400).json({ message: "Course id is not valid ObjectID" });

        const course = await Course.findById(courseID);

        if (!course)
            return res.status(404).json({ message: "No course was found with this ID" });

        return res.status(200).json(course);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: `Failed to retrieve course` });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const courseID = req.params.id;
        const { name, code, instructor, color } = req.body ?? {};

        if (!mongoose.isObjectIdOrHexString(courseID))
            return res.status(400).json({ message: "Course id is not valid ObjectID" });


        const course = await Course.findByIdAndUpdate(courseID, { $set: { name, code, instructor, color } }, { new: true, runValidators: true });

        if (!course)
            return res.status(404).json({ message: "No course was found with ID" });


        return res.status(200).json(course);
    }
    catch (err) {
        if (err.name === "ValidationError" ||
            err.name === "CastError") {
            return res.status(400).json({
                message: err.message
            });
        }

        console.error(err);
        return res.status(500).json({ message: "Failed to update course" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const courseID = req.params.id;

        if (!mongoose.isObjectIdOrHexString(courseID))
            return res.status(400).json({ message: "Course id is not valid ObjectID" });

        const course = await Course.findByIdAndDelete(courseID);

        if (!course)
            return res.status(404).json({ message: "No course was found with ID" })

        await Assignment.deleteMany({ course: courseID });

        return res.status(204).end();
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to delete course" });
    }
});
export default router;
