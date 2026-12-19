const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const Student = require("../models/Student");
const EventRegistration = require("../models/EventRegistration");
const authMiddleware = require("../middleware/authMiddleware");
console.log("ADMIN ROUTES FILE LOADED");
const router = express.Router();
router.get("/check", (req, res) => {
  res.send("Admin routes are working!");
});

// Admin Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password"
      });
    }

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        message: "Admin not found"
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isPasswordCorrect) {
      return res.status(400).json({
        message: "Incorrect password"
      });
    }
     console.log("NEW JWT LOGIN CODE IS RUNNING");
    const token = jwt.sign(
  {
    adminId: admin._id,
    role: "admin"
  },
  process.env.JWT_SECRET,
  { expiresIn: "1d" }
);
res.status(200).json({
  message: "Admin login successful!",
  token: token,
  admin: {
    name: admin.name,
    email: admin.email
  }
});

  } catch (error) {
    res.status(500).json({
      message: "Admin login failed",
      error: error.message
    });
  }
});
// Get All Students (Admin Only)
router.get(
  "/students",
  (req, res, next) => {
    console.log("STUDENTS ROUTE REACHED");
    next();
  },
  authMiddleware,
  async (req, res) => {
    try {
      const students = await Student.find().select("-password");

      res.status(200).json(students);

    } catch (error) {
      res.status(500).json({
        message: "Error fetching students",
        error: error.message
      });
    }
  }
);
// Get Total Event Registrations (Admin Only)
router.get("/registrations/count", authMiddleware, async (req, res) => {
  try {
    const totalRegistrations = await EventRegistration.countDocuments({
      status: "Registered"
    });

    res.status(200).json({
      totalRegistrations
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching registrations",
      error: error.message
    });
  }
});
// Get All Event Registrations (Admin Only)
router.get("/registrations", authMiddleware, async (req, res) => {
  try {
    const registrations = await EventRegistration.find()
      .populate("student", "name email studentId")
      .populate("event", "title date category");

    res.status(200).json(registrations);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching all registrations",
      error: error.message
    });
  }
});
// Admin Cancel Student Event Registration
router.put("/registrations/:registrationId/cancel", authMiddleware, async (req, res) => {
  try {
    const { registrationId } = req.params;

    const registration = await EventRegistration.findById(registrationId);

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found."
      });
    }

    if (registration.status === "Cancelled") {
      return res.status(400).json({
        message: "This registration is already cancelled."
      });
    }

    registration.status = "Cancelled";
    await registration.save();

    res.status(200).json({
      message: "Student registration cancelled successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error cancelling registration.",
      error: error.message
    });
  }
});
// Admin Delete Event Registration
router.delete("/registrations/:registrationId", authMiddleware, async (req, res) => {
  try {
    const { registrationId } = req.params;

    const registration = await EventRegistration.findById(registrationId);

    if (!registration) {
      return res.status(404).json({
        message: "Registration not found."
      });
    }

    await EventRegistration.findByIdAndDelete(registrationId);

    res.status(200).json({
      message: "Registration deleted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting registration.",
      error: error.message
    });
  }
});
module.exports = router;