const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  doctor: String,
  date: String,
  time: String,
  purpose: String,
  status: {
    type: String,
    default: "UPCOMING"
  }
});

module.exports = mongoose.model("Appointment", appointmentSchema);