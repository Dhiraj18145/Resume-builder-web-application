const Resume = require("../models/resume.model");
const PDFDocument = require("pdfkit");

exports.createResume = async (req, res) => {
  try {
    const lastResume = await Resume.findOne().sort({ createdAt: -1 });

    let nextNumber = 1001;

    if (lastResume && lastResume.resumeId) {
      const parts = lastResume.resumeId.split("-");
      const lastNumber = parseInt(parts[2], 10);
      if (!isNaN(lastNumber)) {
        nextNumber = lastNumber + 1;
      }
    }

    const generatedResumeId = `RES-${new Date().getFullYear()}-${nextNumber}`;

    const { resumeId, ...safeBody } = req.body;

    const newResume = await Resume.create({
      ...safeBody,
      resumeId: generatedResumeId,
    });

    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      data: newResume,
    });
  } catch (error) {
    console.error("Create Resume Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create resume",
      error: error.message,
    });
  }
};

exports.getAllResumes = async (req, res) => {
  try {
    const resumes = await Resume.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      resumes,
    });
  } catch (error) {
    console.error("Get All Resumes Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch resumes",
      error: error.message,
    });
  }
};

exports.getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    res.status(200).json({
      success: true,
      data: resume,
    });
  } catch (error) {
    console.error("Get Resume By ID Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch resume",
      error: error.message,
    });
  }
};

exports.updateResume = async (req, res) => {
  try {
    const updatedResume = await Resume.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedResume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      data: updatedResume,
    });
  } catch (error) {
    console.error("Update Resume Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update resume",
      error: error.message,
    });
  }
};

exports.deleteResume = async (req, res) => {
  try {
    const deletedResume = await Resume.findByIdAndDelete(req.params.id);

    if (!deletedResume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });
  } catch (error) {
    console.error("Delete Resume Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete resume",
      error: error.message,
    });
  }
};

exports.downloadPdf = async (req, res) => {
  try {
    const { id } = req.params;

    const resume = await Resume.findById(id);

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    const doc = new PDFDocument({ margin: 50 });

    const safeName = (resume?.personalInfo?.name || "resume").replace(/\s+/g, "_");

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${safeName}.pdf`
    );

    doc.pipe(res);

    // Title
    doc
      .fontSize(22)
      .text(resume?.personalInfo?.name || "Resume", { align: "center" });

    doc.moveDown(0.5);

    // Contact
    doc
      .fontSize(12)
      .text(`Email: ${resume?.personalInfo?.email || "N/A"}`, { align: "center" });

    if (resume?.personalInfo?.phone) {
      doc.text(`Phone: ${resume.personalInfo.phone}`, { align: "center" });
    }

    if (resume?.personalInfo?.location) {
      doc.text(`Location: ${resume.personalInfo.location}`, { align: "center" });
    }

    doc.moveDown();

    // Summary / Objective
    if (resume?.summary) {
      doc
        .fontSize(16)
        .text("Professional Summary", { underline: true });
      doc.moveDown(0.3);
      doc.fontSize(12).text(resume.summary);
      doc.moveDown();
    }

    // Skills
    if (resume?.skills && resume.skills.length > 0) {
      doc
        .fontSize(16)
        .text("Skills", { underline: true });
      doc.moveDown(0.3);

      resume.skills.forEach((skill) => {
        doc.fontSize(12).text(`• ${typeof skill === "string" ? skill : skill.name || ""}`);
      });

      doc.moveDown();
    }

    // Education
    if (resume?.education && resume.education.length > 0) {
      doc
        .fontSize(16)
        .text("Education", { underline: true });
      doc.moveDown(0.3);

      resume.education.forEach((edu) => {
        doc
          .fontSize(12)
          .text(`${edu.degree || ""} ${edu.institution ? `- ${edu.institution}` : ""}`);
        if (edu.year) doc.text(`Year: ${edu.year}`);
        doc.moveDown(0.5);
      });

      doc.moveDown();
    }

    // Experience
    if (resume?.experience && resume.experience.length > 0) {
      doc
        .fontSize(16)
        .text("Experience", { underline: true });
      doc.moveDown(0.3);

      resume.experience.forEach((exp) => {
        doc
          .fontSize(12)
          .text(`${exp.role || ""} ${exp.company ? `- ${exp.company}` : ""}`);
        if (exp.duration) doc.text(`Duration: ${exp.duration}`);
        if (exp.description) doc.text(`Description: ${exp.description}`);
        doc.moveDown(0.5);
      });

      doc.moveDown();
    }

    // Projects
    if (resume?.projects && resume.projects.length > 0) {
      doc
        .fontSize(16)
        .text("Projects", { underline: true });
      doc.moveDown(0.3);

      resume.projects.forEach((project) => {
        doc.fontSize(12).text(`${project.title || "Project"}`);
        if (project.description) doc.text(project.description);
        if (project.link) doc.text(`Link: ${project.link}`);
        doc.moveDown(0.5);
      });

      doc.moveDown();
    }

    doc.end();
  } catch (error) {
    console.error("Download PDF error:", error);
    res.status(500).json({ message: "Failed to download PDF" });
  }
};