const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  studentId: {
    type: String,
    required: true
  },
  contactNumber:{
    type: String,
    required:false
  }
});

module.exports = mongoose.model("Student", studentSchema);