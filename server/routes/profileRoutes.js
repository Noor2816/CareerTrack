const express = require("express");
const Profile = require("../models/Profile");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

router.use(authMiddleware);

// Get logged-in user's profile
router.get("/", async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user.id });

    return res.status(200).json({
      profile: profile || null,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch profile" });
  }
});

// Create or update logged-in user's profile
router.put("/", async (req, res) => {
  try {
    const allowedFields = [
      "fullName",
      "phone",
      "education",
      "skills",
      "projects",
      "certifications",
      "experience",
      "interests",
      "summary",
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    const profile = await Profile.findOneAndUpdate(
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
      message: "Profile saved successfully",
      profile,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Failed to save profile. Check the submitted details.",
    });
  }
});

module.exports = router;
