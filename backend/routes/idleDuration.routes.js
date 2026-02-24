const express = require("express");
const router = express.Router();
const { saveIdleDuration } = require("../controllers/idleDuration.controller");

router.post("/idle-duration", saveIdleDuration);

module.exports = router;