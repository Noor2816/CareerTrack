const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    fullName: { type: String, trim: true, default: "" },
    phone: { type: String, trim: true, default: "" },
    education: {
      degree: { type: String, default: "" },
      fieldOfStudy: { type: String, default: "" },
      institution: { type: String, default: "" },
      graduationYear: { type: String, default: "" },
    },
    skills: [
      {
        name: { type: String, required: true, trim: true },
        level: {
          type: String,
          enum: ["Beginner", "Intermediate", "Advanced"],
          default: "Beginner",
        },
      },
    ],
    projects: [
      {
        title: { type: String, trim: true, default: "" },
        description: { type: String, default: "" },
        technologies: [{ type: String }],
        url: { type: String, default: "" },
      },
    ],
    certifications: [
      {
        name: { type: String, trim: true, default: "" },
        issuer: { type: String, default: "" },
        date: { type: String, default: "" },
      },
    ],
    experience: [
      {
        company: { type: String, default: "" },
        role: { type: String, default: "" },
        duration: { type: String, default: "" },
        description: { type: String, default: "" },
      },
    ],
    interests: [{ type: String }],
    summary: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
