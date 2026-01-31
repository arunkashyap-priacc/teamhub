const Attendance = require("../models/Attendance");
const Leave = require("../models/Leave");

/* ================= CLOCK IN ================= */
// exports.clockIn = async (req, res) => {
//   try {
//     if (!req.user?.id) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }

//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     const alreadyClockedIn = await Attendance.findOne({
//       user: req.user.id,
//       date: today,
//       clockOut: null,
//     });

//     if (alreadyClockedIn) {
//       return res.status(400).json({ message: "Already clocked in" });
//     }

//     const attendance = await Attendance.create({
//       user: req.user.id,
//       date: today,
//       clockIn: new Date(),
//       status: "PRESENT",
//     });

//     res.status(201).json({
//       message: "Clock In successful",
//       attendance,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


exports.clockIn = async (req, res) => {
  try {
    const userId = req.user.id;

    const now = new Date();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // ❌ SAME DAY ENTRY BLOCK
    const existing = await Attendance.findOne({
      user: userId,
      date: today,
    });

    if (existing) {
      return res.status(400).json({
        message: "Attendance already marked for today",
      });
    }

    // ⏰ TIME LIMIT (after 6:30 PM)
    const cutoff = new Date();
    cutoff.setHours(18, 30, 0, 0);

    if (now > cutoff) {
      return res.status(400).json({
        message: "Clock in time expired",
      });
    }

    // 🕘 GRACE PERIOD CHECK
    const graceEnd = new Date();
    graceEnd.setHours(9, 5, 0, 0);

    const status =
      now <= graceEnd ? "PRESENT" : "HALF_DAY";

    const attendance = await Attendance.create({
      user: userId,
      date: today,
      clockIn: now,
      status,
    });

    res.status(201).json({
      message: "Clock In successful",
      attendance,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};






/* ================= CLOCK OUT ================= */
// exports.clockOut = async (req, res) => {
//   try {
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     const attendance = await Attendance.findOne({
//       user: req.user.id,
//       date: today,
//       clockOut: null,
//     });

//     if (!attendance) {
//       return res.status(400).json({ message: "No active session found" });
//     }

//     attendance.clockOut = new Date();

//     // ⏱ hours calculation
//     const diffMs = attendance.clockOut - attendance.clockIn;
//     const workedHours = diffMs / (1000 * 60 * 60);
//     attendance.workedHours = Number(workedHours.toFixed(2));

//     // ✅ STATUS RULE
//     if (workedHours >= 9) {
//       attendance.status = "PRESENT";
//     } else {
//       attendance.status = "HALF_DAY";
//     }

//     await attendance.save();

//     res.json({
//       message: "Clock Out successful",
//       attendance,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

exports.clockOut = async (req, res) => {
  try {
    const userId = req.user.id;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOne({
      user: userId,
      date: today,
      clockOut: null,
    });

    if (!attendance) {
      return res.status(400).json({
        message: "No active clock-in found",
      });
    }

    attendance.clockOut = new Date();

    // ⏱ Worked hours
    const diffMs = attendance.clockOut - attendance.clockIn;
    const workedHours = diffMs / (1000 * 60 * 60);
    attendance.workedHours = Number(workedHours.toFixed(2));

    // ❗ If grace ke andar aaya but clock out bhool gaya
    if (attendance.status === "PRESENT" && workedHours < 9) {
      attendance.status = "HALF_DAY";
    }

    await attendance.save();

    res.json({
      message: "Clock Out successful",
      attendance,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



/* ================= SUMMARY + HISTORY ================= */
exports.getAttendanceData = async (req, res) => {
  try {
    const userId = req.user.id;

    const attendance = await Attendance.find({ user: userId }).sort({ date: -1 });
    const leaves = await Leave.find({ user: userId, status: "Approved" });

    const summary = {
      total: attendance.length,
      present: attendance.filter(a => a.status === "PRESENT").length,
      late: attendance.filter(a => a.status === "LATE").length,
      halfDay: attendance.filter(a => a.status === "HALF_DAY").length,
      leave: leaves.length,
      absent: attendance.filter(a => a.status === "ABSENT").length,
    };

    summary.percentage =
      summary.total === 0
        ? 0
        : (
            ((summary.present + summary.halfDay * 0.5) / summary.total) *
            100
          ).toFixed(1);

    const history = [];

    attendance.forEach(a => {
      history.push({
        date: a.date,
        time:
          a.clockIn && a.clockOut
            ? `${new Date(a.clockIn).toLocaleTimeString()} - ${new Date(
                a.clockOut
              ).toLocaleTimeString()}`
            : "Incomplete",
        status: a.status,
        note:
          a.status === "HALF_DAY"
            ? "Logout: HALF_DAY"
            : a.status === "ABSENT"
            ? "Absent"
            : "Full Day Present",
      });
    });

    leaves.forEach(l => {
      history.push({
        date: l.fromDate,
        time: "Leave Applied",
        status: "LEAVE",
        note: "Approved Leave",
      });
    });

    history.sort((a, b) => new Date(b.date) - new Date(a.date));

    res.json({ summary, history });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


/* ================= GET TODAY ATTENDANCE ================= */
exports.getTodayAttendance = async (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const attendance = await Attendance.findOne({
      user: req.user.id,
      date: { $gte: todayStart, $lte: todayEnd },
    });

    // ✅ null OR attendance object
    res.json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
