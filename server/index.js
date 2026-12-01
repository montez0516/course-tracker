import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import courseRouter from "./routes/CourseRoutes.js";
import assigmentRouter from "./routes/AssignmentRoutes.js";

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const MONGODB_URI = process.env.MONGODB_URI;

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/courses", courseRouter);
app.use("/api/assignments", assigmentRouter);

app.get("/api/health", (req, res) => {
  return res.json({
    status: "ok",
    message: "Student Assignment API Tracker is running",
  });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("Successfully connected to MongoDB");

    app.listen(PORT, (err) => {
      if (err) {
        console.error("Failed to start server with error ", err);
        return;
      }

      console.log(`Server listening on port http://localhost:${PORT}`);
    });
  } catch (err) {
    console.log("Failed to start server with error ", err);
    process.exit(1);
  }
}

startServer();
