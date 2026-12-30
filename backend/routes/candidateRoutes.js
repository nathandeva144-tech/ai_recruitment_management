
const express = require("express");
const router = express.Router();

const {
  registerCandidate,
  getAllCandidates,
  uploadResume,
} = require("../controllers/candidateController");

const { protect, authorize } = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Candidate registration
router.post("/register", protect, registerCandidate);

// Get all candidates - Admin and Staff
router.get(
  "/",
  protect,
  authorize("admin", "staff"),
  getAllCandidates
);

// Upload resume - Candidate only
router.post(
  "/upload-resume",
  protect,
  authorize("candidate"),
  upload.single("resume"),
  uploadResume
);

module.exports = router;
