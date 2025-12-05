import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

/* ============================================================
   USER SIGNUP
============================================================ */
router.post("/signup", async (req, res) => {
  try {
    const { userFullName, email, password, userType, admissionId, employeeId, mobileNumber } = req.body;

    // Check required fields
    if (!userFullName || !email || !password || !userType) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ msg: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    const newUser = new User({
      userFullName,
      email,
      password: hashedPassword,
      userType,
      admissionId: admissionId || "",
      employeeId: employeeId || "",
      mobileNumber: mobileNumber || "",
    });

    await newUser.save();

    res.status(201).json({ msg: "Signup successful" });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});


/* ============================================================
   USER LOGIN
============================================================ */
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required
    if (!email || !password) {
      return res.status(400).json({ msg: "Email & Password required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ msg: "Invalid email or password" });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Invalid email or password" });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      msg: "Login Successful",
      token,
      user: {
        id: user._id,
        name: user.userFullName,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Signin Error:", error);
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;
