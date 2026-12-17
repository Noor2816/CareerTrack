
const express = require("express");
const router = express.Router();

const mongoose = require("mongoose");
const Application = require("../models/Application");
const authMiddleware = require("../middleware/auth");

router.use(authMiddleware);

// POST: Add a new application
router.post("/", async (req, res) => {
  try {
    const { company, role, status } = req.body;

    if (!company || !company.trim() || !role || !role.trim()) {
      return res.status(400).json({
        message: "Company and role are required",
      });
    }

    // Never trust userId from request body; always use authenticated user
    const newApplication = new Application({
      user: req.user.id,
      company,
      role,
      status,
    });

    const savedApplication = await newApplication.save();

    res.status(201).json({
      message: "Application added successfully",
      application: savedApplication,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// GET: Get all applications for the authenticated user
router.get("/", async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// PUT: Update an application
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid application ID",
      });
    }

    const { company, role, status } = req.body;

    // Scope by user ID - only update if the application belongs to the authenticated user
    const updatedApplication = await Application.findOneAndUpdate(
      { _id: id, user: req.user.id },
      { company, role, status },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application updated successfully",
      application: updatedApplication,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
});

// DELETE: Delete an application
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid application ID",
      });
    }

    // Scope by user ID - only delete if the application belongs to the authenticated user
    const deletedApplication = await Application.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!deletedApplication) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json({
      message: "Application deleted successfully",
      application: deletedApplication,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;
