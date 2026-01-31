const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminOnly");
const { broadcastNotification } = require("../controllers/notificationController");


const {
  getAllUsers,
  getUserById,
  updateUserByAdmin,
  updateUserProfileByAdmin,
  getAllAttendance,
  getAllLeaves,
  updateLeaveStatus,
} = require("../controllers/adminController");

// ================= USERS =================
router.get("/users", auth, adminOnly, getAllUsers);
router.get("/users/:id", auth, adminOnly, getUserById);

// 🔹 Admin edit full user (name, email, role etc.)
router.put("/users/:id", auth, adminOnly, updateUserByAdmin);

// 🔹 Admin edit employee profile fields
router.put("/users/:id/profile", auth, adminOnly, updateUserProfileByAdmin);

// ================= ATTENDANCE =================
router.get("/attendance", auth, adminOnly, getAllAttendance);

// ================= LEAVES =================
router.get("/leaves", auth, adminOnly, getAllLeaves);
router.put("/leaves/:id", auth, adminOnly, updateLeaveStatus);


router.post("/notify-all", auth, adminOnly, async (req, res) => {
  const { title, message } = req.body;

  if (!title || !message) {
    return res.status(400).json({ message: "Title & message required" });
  }

  await broadcastNotification(title, message);

  res.json({ message: "Notification sent to all employees" });
});


module.exports = router;
