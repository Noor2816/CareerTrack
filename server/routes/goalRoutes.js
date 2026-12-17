const express = require("express");
const CareerGoal = require("../models/CareerGoal");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.use(authMiddleware);

// Get logged-in user's career goal
router.get("/", async (req, res) => {
  try {
    const goal = await CareerGoal.findOne({ user: req.user.id });

    return res.status(200).json({ goal: goal || null });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch career goal" });
  }
});

// Create or update logged-in user's career goal
router.put("/", async (req, res) => {
  try {
    const allowedFields = [
      "targetRole",
      "preferredLocation",
      "jobType",
      "targetDate",
      "objective",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    const goal = await CareerGoal.findOneAndUpdate(
      { user: req.user.id },
      { $set: updates, $setOnInsert: { user: req.user.id } },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    return res.status(200).json({
      message: "Career goal saved successfully",
      goal,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to save career goal. Check the submitted details.",
    });
  }
});

// Delete logged-in user's career goal
router.delete("/", async (req, res) => {
  try {
    const goal = await CareerGoal.findOneAndDelete({
      user: req.user.id,
    });

    if (!goal) {
      return res.status(404).json({ message: "Career goal not found" });
    }

    return res.status(200).json({
      message: "Career goal deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete career goal" });
  }
});

module.exports = router;
