const Notification = require("../models/Notification");
const User = require("../models/User"); // 👈 ADD THIS

// 🔔 CREATE NOTIFICATION
exports.createNotification = async ({ user, title, message }) => {
  try {
    await Notification.create({
      user,
      title,
      message,
    });
  } catch (err) {
    console.error("Notification error:", err.message);
  }
};

// 👀 GET USER NOTIFICATIONS
exports.getMyNotifications = async (req, res) => {
  const notifications = await Notification.find({ user: req.user.id })
    .sort({ createdAt: -1 });

  res.json(notifications);
};

// ✅ MARK AS READ
exports.markAsRead = async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, {
    isRead: true,
  });

  res.json({ message: "Notification marked as read" });
};



// 🔔 BROADCAST TO ALL EMPLOYEES (NEW)
exports.broadcastNotification = async (title, message) => {
  const employees = await User.find({ role: "employee" });

  const notifications = employees.map(emp => ({
    user: emp._id,
    title,
    message,
  }));

  await Notification.insertMany(notifications);
};
