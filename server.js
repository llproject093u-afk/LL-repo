
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import Letter from "./models/Letter.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

app.use(express.json({ limit: "10kb" }));

// Submit anonymous letter
app.post("/api/letters", async (req, res) => {
  try {
    const { content, agreed } = req.body;

    // Validation
    if (
      typeof content !== "string" ||
      !content.trim() ||
      content.length > 1000
    ) {
      return res.status(400).json({
        message: "Invalid letter content."
      });
    }

    if (agreed !== true) {
      return res.status(400).json({
        message: "You must agree to the rules."
      });
    }

    // Save letter to MongoDB
    const letter = await Letter.create({
      content: content.trim(),
      agreedToPublication: true
    });

    return res.status(201).json({
      message: "Your letter has been submitted successfully!",
      id: letter._id
    });

  } catch (error) {
    console.error("Submission error:", error);

    return res.status(500).json({
      message: "Something went wrong. Please try again."
    });
  }
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  });
