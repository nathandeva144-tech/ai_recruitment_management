
const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  getMe,
  createAdmin,
} = require("../controllers/authController");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes
router.get("/me", protect, getMe);

// Only existing admin can create another admin
router.post(
  "/create-admin",
  protect,
  authorize("admin"),
  createAdmin
);

module.exports = router;
