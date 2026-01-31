const mongoose = require("mongoose");

const leaveSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  fromDate: Date,
  toDate: Date,

  leaveType: {
    type: String,
    enum: ["CASUAL", "HALF", "FULL"],
    required: true,
  },

  days: {
    type: Number, // 0.5 or 1 or more
    required: true,
  },

  reason: String,

  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
}, { timestamps: true });

module.exports = mongoose.model("Leave", leaveSchema);
