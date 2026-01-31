const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getAttendanceData } = require("../controllers/attendanceController");
const {
  clockIn,
  clockOut,
  getTodayAttendance,
} = require("../controllers/attendanceController");

router.post("/clock-in", authMiddleware, clockIn);
router.post("/clock-out", authMiddleware, clockOut);
router.get("/my", authMiddleware, getAttendanceData);
router.get("/today", authMiddleware, getTodayAttendance); // 🔥 REQUIRED

module.exports = router;
