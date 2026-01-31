const Payslip = require("../models/Payslip");
const Attendance = require("../models/Attendance");
const User = require("../models/User");

exports.generatePayslip = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // 🗓 Salary Period (24 → 23)
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 24);
    const end = new Date(now.getFullYear(), now.getMonth(), 23);

    const attendance = await Attendance.find({
      user: userId,
      date: { $gte: start, $lte: end },
      status: "PRESENT",
    });

    const presentDays = attendance.length;
    const workingDays = 30;

    const monthlySalary = user.monthlySalary || 0;
    const dailyRate = monthlySalary / 30;
    const earnings = presentDays * dailyRate;

    const deductions = 0;
    const netPay = earnings - deductions;

    const payslip = await Payslip.create({
      user: userId,
      month: now.toLocaleString("default", { month: "long" }),
      year: now.getFullYear(),
      monthlySalary,
      presentDays,
      workingDays,
      dailyRate,
      earnings,
      deductions,
      netPay,
    });

    res.json(payslip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
