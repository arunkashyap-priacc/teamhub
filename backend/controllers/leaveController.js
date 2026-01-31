const Leave = require("../models/Leave");
const User = require("../models/User");
const { createNotification } = require("./notificationController");
const { calculateCasualLeaves } = require("../utils/casualLeaveCalculator");

/*
====================================
INTERNAL: GET LEAVE BALANCE
====================================
*/
exports.getLeaveBalanceInternal = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");

  const totalCasual = calculateCasualLeaves(new Date(user.dateOfJoining));

  const usedLeaves = await Leave.aggregate([
    {
      $match: {
        user: user._id,
        leaveType: "CASUAL",
        status: "approved",
      },
    },
    {
      $group: {
        _id: null,
        used: { $sum: "$days" },
      },
    },
  ]);

  const used = usedLeaves[0]?.used || 0;

  return {
    totalCasual,
    usedCasual: used,
    remainingCasual: totalCasual - used,
  };
};

/*
====================================
ADMIN: UPDATE LEAVE STATUS
====================================
*/
exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const leave = await Leave.findById(req.params.id).populate("user");
    if (!leave) {
      return res.status(404).json({ message: "Leave not found" });
    }

    leave.status = status;
    await leave.save();

    // 🔔 Notification
    await createNotification({
      user: leave.user._id,
      title: "Leave Update",
      message: `Your ${leave.leaveType} leave has been ${status}`,
    });

    res.json({ message: "Leave updated successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/*
====================================
APPLY LEAVE
====================================
*/
exports.applyLeave = async (req, res) => {
  try {
    const { fromDate, toDate, reason, leaveType } = req.body;

    if (!fromDate || !toDate || !reason || !leaveType) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const from = new Date(fromDate);
    const to = new Date(toDate);
    const days = Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1;

    // 🔴 CASUAL LEAVE CHECK
    if (leaveType === "CASUAL") {
      const balance = await exports.getLeaveBalanceInternal(req.user.id);

      if (balance.remainingCasual < days) {
        return res
          .status(400)
          .json({ message: "Insufficient casual leave balance" });
      }
    }

    const leave = await Leave.create({
      user: req.user.id,
      fromDate,
      toDate,
      days,
      reason,
      leaveType,
      status: "pending",
    });

    res.status(201).json({
      message: "Leave request submitted",
      leave,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/*
====================================
GET MY LEAVES + CASUAL BALANCE
====================================
*/
exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await Leave.find({ user: req.user.id }).sort({
      createdAt: -1,
    });

    const balance = await exports.getLeaveBalanceInternal(req.user.id);

    res.json({
      leaves,
      balance,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
