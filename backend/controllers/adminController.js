const User = require("../models/User");
const Attendance = require("../models/Attendance");
const Leave = require("../models/Leave");
const { createNotification } = require("./notificationController");

// ================= USERS =================
exports.getAllUsers = async (req, res) => {
  const users = await User.find({ role: "employee" }).select("-password");
  res.json(users);
};

exports.getUserById = async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  res.json(user);
};

// 🔹 Admin edit full user (old behaviour restore)
exports.updateUserByAdmin = async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  // 🔔 NOTIFICATION
  await createNotification({
    user: updated._id,
    title: "Profile Updated",
    message: "Admin has updated your account details",
  });

  res.json(updated);
};


// 🔹 Admin edit employee profile (employeeId, salary etc.)
exports.updateUserProfileByAdmin = async (req, res) => {
  const { employeeId, domain, designation, salary } = req.body;

  const user = await User.findByIdAndUpdate(
    req.params.id,
    {
      employeeId,
      domain,
      designation,
      salary,
      dateOfJoining,
    },
    { new: true }
  );

  // 🔔 NOTIFICATION
  await createNotification({
    user: user._id,
    title: "Profile Information Updated",
    message: "Admin has updated your employment details",
  });

  res.json(user);
};


// ================= ATTENDANCE =================
exports.getAllAttendance = async (req, res) => {
  const attendance = await Attendance.find().populate("user");
  res.json(attendance);
};

// ================= LEAVES =================
exports.getAllLeaves = async (req, res) => {
  const leaves = await Leave.find().populate("user");
  res.json(leaves);
};

// 🔔 Leave approve / reject + Notification
exports.updateLeaveStatus = async (req, res) => {
  const { status } = req.body; // approved / rejected

  const leave = await Leave.findById(req.params.id).populate("user");

  if (!leave) {
    return res.status(404).json({ message: "Leave not found" });
  }

  leave.status = status;
  await leave.save();

  // 🔔 Notification create
  await createNotification({
    user: leave.user._id,
    title: "Leave Update",
    message: `Your leave request has been ${status}`,
  });

  res.json({
    message: "Leave updated & notification sent",
    leave,
  });
};
