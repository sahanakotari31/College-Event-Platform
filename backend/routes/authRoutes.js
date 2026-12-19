const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

const router = express.Router();

// Student Registration
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, studentId, contactNumber } = req.body;

    if (!name || !email || !password || !studentId) {
      return res.status(400).json({
        message: "Please fill all the fields"
      });
    }

    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = new Student({
      name,
      email,
      password: hashedPassword,
      studentId,
      contactNumber
    });

    await newStudent.save();

    res.status(201).json({
      message: "Student registered successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });
  }
});
// Student Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password"
      });
    }

    const student = await Student.findOne({ email });

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      student.password
    );

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Incorrect password"
      });
    }
  const token = jwt.sign(
  {
    studentId: student._id,
    role: "student"
  },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);

res.status(200).json({
  message: "Login successful!",
  token: token,
  student: {
    _id: student._id,
    name: student.name,
    email: student.email,
    studentId: student.studentId
  }
});

  } catch (error) {
    res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }
});
module.exports = router;