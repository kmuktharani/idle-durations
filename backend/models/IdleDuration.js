const mongoose = require("mongoose");

const idleDurationSchema = new mongoose.Schema({
  employeeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Employee",
    required: true,
  },
  idleStartTime: {
    type: Date,
    required: true,
  },
  idleEndTime: {
    type: Date,
    required: true,
  },
  idleDuration: {
    type: Number, // seconds
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("IdleDuration", idleDurationSchema);