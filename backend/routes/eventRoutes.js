const express = require("express");
const Event = require("../models/Event");
const Student = require("../models/Student");
const sendRegistrationEmail = require("../emailService");
const authMiddleware = require("../middleware/authMiddleware");
const EventRegistration = require("../models/EventRegistration");
const Notification = require("../models/Notification");
const studentAuthMiddleware = require("../middleware/studentAuthMiddleware");

const router = express.Router();

// Get all events with seat availability
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    console.log("UPDATED SEAT AVAILABILITY API IS RUNNING");

    const eventsWithAvailability = await Promise.all(
      events.map(async (event) => {
        const totalRegistered = await EventRegistration.countDocuments({
          event: event._id,
          status: "Registered"
        });

        return {
          ...event.toObject(),
          totalRegistered,
          availableSeats: Math.max(
            0,
            event.maxParticipants - totalRegistered
          )
        };
      })
    );

    res.status(200).json(eventsWithAvailability);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch events",
      error: error.message
    });
  }
});
// Add a new event (Admin only)
router.post("/", authMiddleware, async (req, res) => {
  try {
    const newEvent = new Event({
      ...req.body,
      createdBy: req.admin.adminId
    });

    await newEvent.save();

    res.status(201).json({
      message: "Event created successfully!",
      event: newEvent
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to create event",
      error: error.message
    });
  }
});

// Update an event (Admin only)
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({
      message: "Event updated successfully!",
      event: updatedEvent
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update event",
      error: error.message
    });
  }
});

// Delete an event (Admin only)
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id);

    if (!deletedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({
      message: "Event deleted successfully!"
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete event",
      error: error.message
    });
  }
});

// Student Register for an Event
// Register for an Event
router.post("/:eventId/register", studentAuthMiddleware, async (req, res) => {
  console.log("STUDENT REGISTRATION ROUTE STARTED");
  try {
    const { eventId } = req.params;
    const studentId = req.student.studentId;
    const { contactNumber } = req.body;

if (!contactNumber || !contactNumber.trim()) {
  return res.status(400).json({
    message: "Please enter your contact number."
  });
}

    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        message: "Event not found."
      });
    }

    if (new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({
        message: "Registration deadline has passed."
      });
    }

    // Check whether a registration already exists
    const existingRegistration = await EventRegistration.findOne({
      student: studentId,
      event: eventId
    });

    // Prevent duplicate active registrations
    if (existingRegistration && existingRegistration.status === "Registered") {
      return res.status(400).json({
        message: "You have already registered for this event."
      });
    }

    // Check available seats
    const totalRegistered = await EventRegistration.countDocuments({
      event: eventId,
      status: "Registered"
    });

    if (totalRegistered >= event.maxParticipants) {
      return res.status(400).json({
        message: "Sorry, this event is full."
      });
    }

    // Reactivate a cancelled registration
    // Reactivate a cancelled registration
if (existingRegistration && existingRegistration.status === "Cancelled") {
  existingRegistration.status = "Registered";
  existingRegistration.contactNumber = contactNumber.trim();
  await existingRegistration.save();

} else {
  // Create a new registration if no previous record exists
  const newRegistration = new EventRegistration({
    student: studentId,
    event: eventId,
    contactNumber: contactNumber.trim()
  });

  await newRegistration.save();
}

    // Fetch student details
    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({
        message: "Student not found."
      });
    }

    // Send registration confirmation email
    console.log("EMAIL FUNCTION STARTED");
    console.log("EMAIL_USER loaded:", Boolean(process.env.EMAIL_USER));

    await sendRegistrationEmail(
      student.email,
      student.name,
      event.title,
      event.date.toDateString()
    );

    console.log("EMAIL SENT SUCCESSFULLY");
    // Create registration notification
await Notification.create({
  student: studentId,
  title: "Registration Successful!",
  message: `You have successfully registered for ${event.title}.`,
  type: "registration"
});

console.log("REGISTRATION NOTIFICATION CREATED");

    res.status(201).json({
      message: "Successfully registered for the event! Confirmation email sent."
    });

  } catch (error) {
    res.status(500).json({
      message: "Event registration failed.",
      error: error.message
    });
  }
});
// Get registrations of the logged-in student
router.get("/my-registrations", studentAuthMiddleware, async (req, res) => {
  try {
    const studentId = req.student.studentId;

    const registrations = await EventRegistration.find({
      student: studentId,
      status: "Registered"
    }).populate("event");

    res.status(200).json(registrations);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch your registrations.",
      error: error.message
    });
  }
});
// Get Student Registration History
router.get("/registration-history", studentAuthMiddleware, async (req, res) => {
  try {
    const studentId = req.student.studentId;

    const registrations = await EventRegistration.find({
      student: studentId
    }).populate("event");

    res.status(200).json(registrations);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch registration history.",
      error: error.message
    });
  }
});
// Cancel Event Registration
router.put("/:eventId/cancel", studentAuthMiddleware, async (req, res) => {
  try {
    const { eventId } = req.params;
    const studentId = req.student.studentId;

    const registration = await EventRegistration.findOne({
      student: studentId,
      event: eventId,
      status: "Registered"
    });

    if (!registration) {
      return res.status(404).json({
        message: "Active registration not found."
      });
    }

    registration.status = "Cancelled";
    await registration.save();

    res.status(200).json({
      message: "Event registration cancelled successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to cancel registration.",
      error: error.message
    });
  }
});
module.exports = router;