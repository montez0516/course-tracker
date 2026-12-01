import express from "express";
import Course from "../models/Course.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();

    return res.status(200).json(courses);
  } catch (err) {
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
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    } else return res.status(500).json({ message: "Failed to create course" });
  }
});

export default router;
