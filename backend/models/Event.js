const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    category: {
      type: String,
      required: true
    },

    date: {
      type: Date,
      required: true
    },

    time: {
      type: String,
      required: true
    },

    venue: {
      type: String,
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    registrationDeadline: {
      type: Date,
      required: true
    },

    maxParticipants: {
      type: Number,
      default: 100
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);