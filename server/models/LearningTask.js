const mongoose = require("mongoose");

const learningTaskSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    skill: {
      type: String,
      required: true,
      trim: true,
    },
    sourceJobTitle: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

learningTaskSchema.index({ user: 1, skill: 1 });

module.exports = mongoose.model("LearningTask", learningTaskSchema);
