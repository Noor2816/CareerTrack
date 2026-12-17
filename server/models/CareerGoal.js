const mongoose = require("mongoose");

const careerGoalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    targetRole: { type: String, trim: true, default: "" },
    preferredLocation: { type: String, trim: true, default: "" },
    jobType: {
      type: String,
      enum: ["Full-time", "Internship", "Part-time", "Remote", "Any"],
      default: "Any",
    },
    targetDate: { type: Date, default: null },
    objective: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CareerGoal", careerGoalSchema);
