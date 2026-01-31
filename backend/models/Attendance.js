const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    clockIn: Date,
    clockOut: Date,

    workedHours: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      enum: ["PRESENT", "HALF_DAY", "ABSENT", "LATE"],
      default: "ABSENT",
    },

    // 🔥 VERY IMPORTANT FOR WALLET
    dayFraction: {
      type: Number,
      default: 0, // 1, 0.5, 0
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attendance", attendanceSchema);
