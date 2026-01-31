const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const Notification = require("../models/Notification");

// GET MY NOTIFICATIONS
router.get("/", auth, async (req, res) => {
  const list = await Notification.find({ user: req.user.id })
    .sort({ createdAt: -1 });

  res.json(list);
});

// MARK AS READ
router.put("/:id/read", auth, async (req, res) => {
  await Notification.findByIdAndUpdate(req.params.id, {
    isRead: true,
  });
  res.json({ message: "Marked as read" });
});

module.exports = router;
