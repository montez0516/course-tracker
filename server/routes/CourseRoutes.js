import express from "express";
import Course from "../models/Course.js";

const router = express.Router();

router.get("/", (req, res) => {
    Course.find()
        .then(courses => {
            console.log(courses);
            res.status(200).json(courses);
        })
        .catch(console.error);
})

export default router;