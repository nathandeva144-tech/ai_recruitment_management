
const Candidate = require("../models/Candidate");

// Register candidate details
const registerCandidate = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      qualification,
      skills,
      experience,
      appliedJob,
      resumeUrl,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !qualification ||
      !skills ||
      !appliedJob
    ) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const userId = req.user._id || req.user.id;

    const skillsArray = Array.isArray(skills)
      ? skills
      : skills.split(",").map((skill) => skill.trim()).filter(Boolean);

    const candidate = await Candidate.create({
      userId,
      fullName,
      email,
      phone,
      qualification,
      skills: skillsArray,
      experience: experience || "Fresher",
      appliedJob,
      resumeUrl: resumeUrl || "",
    });

    res.status(201).json({
      message: "Candidate registered successfully!",
      candidate,
    });
  } catch (error) {
    console.error("Candidate Registration Error:", error);
    res.status(500).json({
      message: "Server error while registering candidate",
    });
  }
};

// Get all candidates
const getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find()
      .populate("userId", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: candidates.length,
      candidates,
    });
  } catch (error) {
    console.error("Get Candidates Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch candidates",
    });
  }
};

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a resume file",
      });
    }

    const userId = req.user._id || req.user.id;

    // Find the latest candidate profile of the logged-in user
    const candidate = await Candidate.findOne({ userId }).sort({
      createdAt: -1,
    });

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: "Candidate profile not found. Register first.",
      });
    }

    candidate.resumeUrl = `/uploads/${req.file.filename}`;
    await candidate.save();

    res.status(200).json({
      success: true,
      message: "Resume uploaded successfully!",
      resumeUrl: candidate.resumeUrl,
    });
  } catch (error) {
    console.error("Resume Upload Error:", error);

    res.status(500).json({
      success: false,
      message: "Resume upload failed",
    });
  }
};

module.exports = {
  registerCandidate,
  getAllCandidates,
  uploadResume,
};