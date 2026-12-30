
const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
    },

    qualification: {
      type: String,
      required: true,
    },

    skills: {
      type: [String],
      required: true,
    },

    experience: {
      type: String,
      default: "Fresher",
    },

    appliedJob: {
      type: String,
      required: true,
    },

    resumeUrl: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Rejected"],
      default: "Applied",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Candidate", candidateSchema);