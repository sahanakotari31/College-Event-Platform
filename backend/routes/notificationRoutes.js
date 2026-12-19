const express = require("express");
const Notification = require("../models/Notification");
const studentAuthMiddleware = require("../middleware/studentAuthMiddleware");

const router = express.Router();

// Get logged-in student's notifications
router.get("/", studentAuthMiddleware, async (req, res) => {
  try {
    const studentId = req.student.studentId;
    

    const notifications = await Notification.find({
      student: studentId
    }).sort({ createdAt: -1 });
    

    res.status(200).json(notifications);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch notifications",
      error: error.message
    });
  }
});

// Mark all notifications as read
router.put("/mark-all-read", studentAuthMiddleware, async (req, res) => {
  try {
    const studentId = req.student.studentId;

    await Notification.updateMany(
      {
        student: studentId,
        isRead: false
      },
      {
        $set: { isRead: true }
      }
    );

    res.status(200).json({
      message: "All notifications marked as read"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update notifications",
      error: error.message
    });
  }
});

module.exports = router;