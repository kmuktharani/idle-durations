const mongoose = require("mongoose");

const idleTimeSchema = new mongoose.Schema({
  employee_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true
  },
  idle_duration: {
    type: Number, // seconds
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("IdleTime", idleTimeSchema);