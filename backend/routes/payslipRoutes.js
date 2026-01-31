const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const { generatePayslip } = require("../controllers/payslipController");

router.post("/generate", auth, generatePayslip);

router.get("/", auth, async (req, res) => {
  const Payslip = require("../models/Payslip");
  const list = await Payslip.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(list);
});

module.exports = router;
