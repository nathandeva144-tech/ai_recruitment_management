require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const User = require("./models/User");
const createFirstAdmin = async () => {
  try {
    const { BOOTSTRAP_ADMIN_NAME, BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_PASSWORD } = process.env;
    if (
      !BOOTSTRAP_ADMIN_NAME ||
      !BOOTSTRAP_ADMIN_EMAIL ||
      !BOOTSTRAP_ADMIN_PASSWORD
    ) {
      throw new Error("Admin bootstrap details missing in .env");
    }
    await connectDB();
    const email = BOOTSTRAP_ADMIN_EMAIL.trim().toLowerCase();
    const existingAdmin = await User.findOne({
      email,
    });
    if (existingAdmin) {
      console.log("An account with this email already exists.");
      return;
    }
    const admin = await User.create({
      name: BOOTSTRAP_ADMIN_NAME,
      email,
      password: BOOTSTRAP_ADMIN_PASSWORD,
      role: "admin",
    });
    console.log("First admin created successfully!");
    console.log("Admin email:", admin.email);
  } catch (error) {
    console.error("Admin setup error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};
createFirstAdmin();