const cron = require("node-cron");
const Attendance = require("../models/Attendance");

/*
⏰ Everyday at 6:30 PM
*/
cron.schedule("30 18 * * *", async () => {
  console.log("⏰ Auto clock-out job started");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activeAttendances = await Attendance.find({
    date: today,
    clockOut: null,
  });

  for (let att of activeAttendances) {
    att.clockOut = new Date();

    const diffMs = att.clockOut - att.clockIn;
    const workedHours = diffMs / (1000 * 60 * 60);
    att.workedHours = Number(workedHours.toFixed(2));

    // ⏱ Clock-in time check
    const clockIn = new Date(att.clockIn);
    const clockInMinutes =
      clockIn.getHours() * 60 + clockIn.getMinutes();

    const graceLimit = 9 * 60 + 5; // 9:05 AM

    if (clockInMinutes <= graceLimit && workedHours >= 9) {
      att.status = "PRESENT";
    } else {
      att.status = "HALF_DAY";
    }

    await att.save();
    console.log(`✅ Auto clock-out done for user ${att.user}`);
  }
});
