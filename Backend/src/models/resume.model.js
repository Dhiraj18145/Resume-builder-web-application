const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    resumeId: {
      type: String,
      unique: true,
    },
    personalInfo: {
      fullName: { type: String, default: "" },
      dob: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      title: { type: String, default: "" },
      summary: { type: String, default: "" },
    },
    education: [
      {
        degree: String,
        institute: String,
        year: String,
      },
    ],
    experience: [
      {
        role: String,
        company: String,
        duration: String,
        description: String,
      },
    ],
    skills: [String],
    projects: [
      {
        name: String,
        description: String,
        link: String,
      },
    ],
    certifications: [
      {
        name: String,
        issuer: String,
        year: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);