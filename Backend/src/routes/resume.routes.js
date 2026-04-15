const express = require("express");
const router = express.Router();
const {
  createResume,
  getAllResumes,
  getResumeById,
  updateResume,
  deleteResume,
  downloadPdf,
} = require("../controllers/resume.controller");

router.post("/", createResume);
router.get("/", getAllResumes);
router.get("/:id", getResumeById);
router.put("/:id", updateResume);
router.delete("/:id", deleteResume);
router.get("/:id/download",downloadPdf);

module.exports = router;
