const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
require("./jobs/autoClockOut");


const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect DB
connectDB();

// routes
app.use("/api/admin", require("./routes/adminRoutes"));
app.use("/api/admin", require("./routes/adminLeaveRoutes"));



app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));
app.use("/api/leaves", require("./routes/leaveRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));
app.use("/api/wallet", require("./routes/walletRoutes"));
app.use("/api/payslips", require("./routes/payslipRoutes"));
app.use("/api/otp", require("./routes/otpRoutes"));










const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
