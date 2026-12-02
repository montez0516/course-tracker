import express from "express";
import Course from "../models/Course.js";
import Assignment from "../models/Assignment.js";
import mongoose from "mongoose";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const assignments = await Assignment.find().populate("course");
        return res.status(200).json(assignments);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to get assignments" });
    }
});

router.post("/", async (req, res) => {
    try {
        const { course, title, description, dueDate, priority, completed } = req.body ?? {};

        if (!mongoose.isObjectIdOrHexString(course))
            return res.status(400).json({ message: "Course ID is not valid" });

        if (!await Course.exists({ _id: course }))
            return res.status(404).json({ message: "Course could not be found for assignment" });

        const assignment = await Assignment.create({ course, title, description, dueDate, priority, completed });

        await assignment.populate("course");

        return res.status(201).json(assignment);

    }
    catch (err) {
        if (err.name === "ValidationError" || err.name === "CastError") {
            return res.status(400).json({ message: err.message });
        } else {
            console.error(err);
            return res.status(500).json({ message: "Failed to create assignment" });
        }
    }
});

router.get("/:id", async (req, res) => {
    try {
        const assignmentID = req.params.id;

        if (!mongoose.isObjectIdOrHexString(assignmentID))
            return res.status(400).json({ message: "Assignment ID is not valid" });

        const assignment = await Assignment.findById(assignmentID).populate("course");

        if (!assignment)
            return res.status(404).json({ message: "Assignment with ID could not be found" });

        return res.status(200).json(assignment);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to retrieve assignment" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const assignmentID = req.params.id;

        if (!mongoose.isObjectIdOrHexString(assignmentID))
            return res.status(400).json({ message: "Assignment ID is not valid" });

        const { course, title, description, dueDate, priority, completed } = req.body ?? {};

        if (course !== undefined) {
            if (!mongoose.isObjectIdOrHexString(course))
                return res.status(400).json({ message: "Course ID is not valid" });

            if (!await Course.exists({ _id: course }))
                return res.status(404).json({ message: "Course could not be found for assignment" });
        }

        const assignment = await Assignment.findByIdAndUpdate(assignmentID,
            { $set: { course, title, description, dueDate, priority, completed } },
            { new: true, runValidators: true }).populate("course");

        if (!assignment)
            return res.status(404).json({ message: "Assignment with ID could not be found" });


        return res.status(200).json(assignment);
    }
    catch (err) {
        if (err.name === "ValidationError" || err.name === "CastError") {
            return res.status(400).json({ message: err.message });
        } else {
            console.error(err);
            return res.status(500).json({ message: "Failed to update assignment" });
        }
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const assignmentID = req.params.id;

        if (!mongoose.isObjectIdOrHexString(assignmentID))
            return res.status(400).json({ message: "Assignment ID is not valid" });

        const assignment = await Assignment.findByIdAndDelete(assignmentID);

        if (!assignment)
            return res.status(404).json({ message: "Assignment with ID could not be found" });

        return res.status(204).end();
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Failed to delete assignment" });
    }
})

export default router;