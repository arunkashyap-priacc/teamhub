import { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import {
  FaClock,
  FaCheckCircle,
  FaCalendarAlt,
  FaHourglassHalf,
  FaRegClock,
} from "react-icons/fa";

const API = "http://localhost:5000/api/attendance";

const Clock = () => {
  const [time, setTime] = useState(new Date());
  const [clockInTime, setClockInTime] = useState(null);
  const [clockOutTime, setClockOutTime] = useState(null);
  const [workedHours, setWorkedHours] = useState(0);
  const [workStatus, setWorkStatus] = useState("Not Working");

  const timerRef = useRef(null);
  const token = localStorage.getItem("token");

  /* ⏰ LIVE CLOCK */
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  /* 🔄 FETCH TODAY ATTENDANCE (Reusable) */
const fetchTodayAttendance = useCallback(async () => {
  try {
    const res = await axios.get(`${API}/today`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = res.data;
    if (!data) return;

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    if (data.clockIn && !data.clockOut) {
      setClockInTime(new Date(data.clockIn));
      setClockOutTime(null);
      setWorkStatus("Working");
      startTimer(data.clockIn);
    }

    if (data.clockOut) {
      setClockInTime(new Date(data.clockIn));
      setClockOutTime(new Date(data.clockOut));
      setWorkedHours(data.workedHours || 0);
      setWorkStatus("Completed");
    }
  } catch {
    console.log("No attendance for today");
  }
}, [token]);




  /* 🔁 INITIAL FETCH + POLLING (AUTO CLOCK-OUT SYNC) */
 useEffect(() => {
  fetchTodayAttendance();

  const poll = setInterval(() => {
    fetchTodayAttendance();
  }, 30000);

  return () => clearInterval(poll);
}, [fetchTodayAttendance]);


  /* ⏱ TIMER */
  const startTimer = (startTime) => {
    timerRef.current = setInterval(() => {
      const diff = new Date() - new Date(startTime);
      setWorkedHours(diff / (1000 * 60 * 60));
    }, 1000);
  };

  /* 🟢 CLOCK IN */
  const handleClockIn = async () => {
    try {
      const res = await axios.post(
        `${API}/clock-in`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const ci = res.data.attendance.clockIn;

      setClockInTime(new Date(ci));
      setClockOutTime(null);
      setWorkedHours(0);
      setWorkStatus("Working");

      startTimer(ci);
    } catch (err) {
      alert(err.response?.data?.message || "Clock In failed");
    }
  };

  /* 🔴 CLOCK OUT */
  const handleClockOut = async () => {
    try {
      const res = await axios.post(
        `${API}/clock-out`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      setClockOutTime(new Date(res.data.attendance.clockOut));
      setWorkedHours(res.data.attendance.workedHours);
      setWorkStatus("Completed");
    } catch (err) {
      alert(err.response?.data?.message || "Clock Out failed");
    }
  };

  const formatTime = (d) =>
    d
      ? new Date(d).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      : "--:--:--";

  const formatHours = (h) =>
    `${Math.floor(h)}h ${Math.round((h % 1) * 60)}m`;

  return (
    <div className="container py-4">
      {/* HEADER */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Attendance Clock</h2>
        <h1 className="display-5 fw-bold text-primary">
          {formatTime(time)}
        </h1>
      </div>

      {/* STATUS CARD */}
      <div className="card shadow-sm mb-4 text-center">
        <div className="card-body">
          <FaCheckCircle className="text-success fs-3 mb-2" />
          <h5 className="mb-0">Status</h5>
          <p className="fw-bold">{workStatus}</p>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="text-center mb-4">
        <button
          className="btn btn-success px-4 me-2"
          onClick={handleClockIn}
          disabled={workStatus !== "Not Working"}
        >
          <FaRegClock /> Clock In
        </button>

        <button
          className="btn btn-danger px-4"
          onClick={handleClockOut}
          disabled={workStatus !== "Working"}
        >
          <FaHourglassHalf /> Clock Out
        </button>
      </div>

      {/* INFO CARDS */}
      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <FaClock className="text-primary fs-4 mb-2" />
              <p className="mb-1">Clock In</p>
              <b>{formatTime(clockInTime)}</b>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <FaClock className="text-danger fs-4 mb-2" />
              <p className="mb-1">Clock Out</p>
              <b>{formatTime(clockOutTime)}</b>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <FaCalendarAlt className="text-warning fs-4 mb-2" />
              <p className="mb-1">Worked Hours</p>
              <b>{formatHours(workedHours)}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clock;
