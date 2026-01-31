const Attendance = require("../models/Attendance");
const User = require("../models/User");
const { createNotification } = require("./notificationController");

const markAbsentUsers = async () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const users = await User.find();

  for (const user of users) {
    const attendance = await Attendance.findOne({
      user: user._id,
      date: today,
    });

    if (!attendance) {
      await Attendance.create({
        user: user._id,
        date: today,
        status: "ABSENT",
      });
    }
  }

  console.log("Absent users marked successfully");
};

await createNotification({
  user: userId,
  title: "Attendance Update",
  message: "You were marked absent by admin",
});

module.exports = markAbsentUsers;
