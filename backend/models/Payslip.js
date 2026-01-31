const mongoose = require("mongoose");

const payslipSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    month: {
      type: String, // "December 2025"
      required: true,
    },

    year: {
      type: Number,
      required: true,
    },

    monthlySalary: Number,
    presentDays: Number,
    workingDays: Number,
    dailyRate: Number,

    earnings: Number,
    deductions: Number,
    netPay: Number,

    generatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payslip", payslipSchema);
