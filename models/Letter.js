
import mongoose from "mongoose";

const letterSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    trim: true,
    maxlength: 1000
  },

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending"
  },

  agreedToPublication: {
    type: Boolean,
    required: true
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Letter = mongoose.model("Letter", letterSchema);

export default Letter;
