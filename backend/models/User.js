const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    /* =====================
       BASIC INFO
    ====================== */
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "employee"],
      default: "employee",
    },

    /* =====================
       EMPLOYEE EDITABLE
    ====================== */
    phone: String,
    dob: String,
    address1: String,
    address2: String,
    city: String,
    state: String,
    country: String,
    pincode: String,

    /* =====================
       ADMIN ONLY
    ====================== */
    employeeId: String,
    domain: String,
    designation: String,

    dateOfJoining: {
      type: Date,          // ✅ DATE TYPE (best practice)
      default: null,
    },

    monthlySalary: {
      type: Number,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
