const express = require("express");
const LearningTask = require("../models/LearningTask");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.use(authMiddleware);

// Get logged-in user's roadmap
router.get("/", async (req, res) => {
  try {
    const tasks = await LearningTask.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    return res.status(200).json({ tasks });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch roadmap." });
  }
});

// Add a skill to the roadmap
router.post("/", async (req, res) => {
  try {
    const skill = String(req.body.skill || "").trim();
    const sourceJobTitle = String(req.body.sourceJobTitle || "").trim();

    if (!skill) {
      return res.status(400).json({ message: "Skill is required." });
    }

    const existingTask = await LearningTask.findOne({
      user: req.user.id,
      skill: { $regex: `^${skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, $options: "i" },
    });

    if (existingTask) {
      return res.status(200).json({
        message: "This skill is already in your roadmap.",
        task: existingTask,
      });
    }

    const task = await LearningTask.create({
      user: req.user.id,
      skill,
      sourceJobTitle,
    });

    return res.status(201).json({
      message: "Skill added to your roadmap.",
      task,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to add roadmap task." });
  }
});

// Update task status
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Completed"].includes(status)) {
      return res.status(400).json({ message: "Invalid task status." });
    }

    const task = await LearningTask.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { status },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Roadmap task not found." });
    }

    return res.status(200).json({
      message: "Roadmap task updated.",
      task,
    });
  } catch (error) {
    return res.status(400).json({ message: "Unable to update roadmap task." });
  }
});

// Dismiss a task
router.delete("/:id", async (req, res) => {
  try {
    const task = await LearningTask.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ message: "Roadmap task not found." });
    }

    return res.status(200).json({ message: "Roadmap task dismissed." });
  } catch (error) {
    return res.status(400).json({ message: "Unable to dismiss roadmap task." });
  }
});

module.exports = router;
