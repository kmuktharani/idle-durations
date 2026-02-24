const IdleDuration = require("../models/IdleDuration");

exports.saveIdleDuration = async (req, res) => {
  try {
    const { employeeId, idleStartTime, idleEndTime } = req.body;

    if (!employeeId || !idleStartTime || !idleEndTime) {
      return res.status(400).json({ message: "All fields required" });
    }

    const start = new Date(idleStartTime);
    const end = new Date(idleEndTime);

    const idleDuration = Math.floor((end - start) / 1000); // seconds

    const idleRecord = await IdleDuration.create({
      employeeId,
      idleStartTime: start,
      idleEndTime: end,
      idleDuration,
    });

    res.status(201).json({
      message: "Idle duration saved",
      data: idleRecord,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};