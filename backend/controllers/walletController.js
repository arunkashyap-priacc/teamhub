const Attendance = require("../models/Attendance");
const User = require("../models/User");

exports.getWallet = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1️⃣ USER FETCH (salary ke liye)
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const monthlySalary = user.monthlySalary || 0;
    const dailyRate = monthlySalary / 30;

    // 2️⃣ DATE RANGE (24 → 23)
    const today = new Date();
    let startDate, endDate;

    if (today.getDate() >= 24) {
      startDate = new Date(today.getFullYear(), today.getMonth(), 24);
      endDate = new Date(today.getFullYear(), today.getMonth() + 1, 23);
    } else {
      startDate = new Date(today.getFullYear(), today.getMonth() - 1, 24);
      endDate = new Date(today.getFullYear(), today.getMonth(), 23);
    }

    // 3️⃣ ATTENDANCE FETCH
    const attendance = await Attendance.find({
      user: userId,
      date: { $gte: startDate, $lte: endDate },
    });

    const workingDays = attendance.length;

    const presentDays = attendance.reduce((total, a) => {
      if (a.status === "PRESENT") return total + 1;
      if (a.status === "HALF_DAY") return total + 0.5;
      return total;
    }, 0);

    const earnings = Math.round(presentDays * dailyRate);
    const attendancePercent =
      workingDays > 0
        ? Math.round((presentDays / workingDays) * 100)
        : 0;

    // 4️⃣ FINAL RESPONSE
    res.json({
      workingDays,
      presentDays,
      attendance: attendancePercent,
      monthlySalary,
      dailyRate: Math.round(dailyRate),
      earnings,
      deductions: 0,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
