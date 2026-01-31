// routes/adminLeaveRoutes.js
const express = require("express");
const router = express.Router();
const Leave = require("../models/Leave");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// 🔹 Get all pending leaves
router.get("/leaves", auth, admin, async (req, res) => {
  const leaves = await Leave.find({ status: "pending" }).populate(
    "user",
    "name email"
  );
  res.json(leaves);
});

// 🔹 Approve / Reject leave
router.put("/leaves/:id", auth, admin, async (req, res) => {
  const { status, adminRemark } = req.body;

  const leave = await Leave.findById(req.params.id);
  if (!leave) return res.status(404).json({ message: "Leave not found" });

  leave.status = status; // approved / rejected
  leave.adminRemark = adminRemark;
  await leave.save();

  res.json({ message: "Leave updated successfully", leave });
});

module.exports = router;
