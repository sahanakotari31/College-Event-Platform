const mongoose = require("mongoose");

const eventRegistrationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
      required: true
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true
    },
    contactNumber: {
      type: String,
      required: true
    },
    registeredAt: {
      type: Date,
      default: Date.now
    },

    status: {
      type: String,
      enum: ["Registered", "Cancelled"],
      default: "Registered"
    }
  },
  { timestamps: true }
);

// Prevent a student from registering for the same event twice
eventRegistrationSchema.index(
  { student: 1, event: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "EventRegistration",
  eventRegistrationSchema
);