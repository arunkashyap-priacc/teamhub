import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaCalendarAlt } from "react-icons/fa";

const API = "http://localhost:5000/api/attendance";

export default function Attendance() {
  const [summary, setSummary] = useState({
    total: 0,
    present: 0,
    late: 0,
    halfDay: 0,
    leave: 0,
    absent: 0,
    percentage: 0,
  });

  const [history, setHistory] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const res = await axios.get(`${API}/my`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setSummary(res.data.summary);
        setHistory(res.data.history);
      } catch (err) {
        console.error("Attendance fetch error", err);
      }
    };

    fetchAttendance();
  }, [token]);

  // ⏱ worked hours formatter
  const formatWorkedHours = (hours) => {
    if (!hours) return "0h 0m";
    const h = Math.floor(hours);
    const m = Math.round((hours % 1) * 60);
    return `${h}h ${m}m`;
  };

  // 📌 status text
  const getStatusText = (status) => {
    if (status === "PRESENT") return "Full Day Present";
    if (status === "HALF_DAY") return "Half Day";
    if (status === "ABSENT") return "Absent";
    if (status === "LEAVE") return "Leave";
    return status;
  };

  return (
    <div className="attendance-page">
      <h2 className="page-title">My Attendance</h2>
      <p className="page-subtitle">
        View your attendance history and statistics
      </p>

      {/* SUMMARY CARDS */}
      <div className="attendance-cards">
        <Card title="Total" value={summary.total} />
        <Card title="Present" value={summary.present} />
        <Card title="Late" value={summary.late} />
        <Card title="Half Day" value={summary.halfDay} />
        <Card title="Leave" value={summary.leave} />
        <Card title="Absent" value={summary.absent} />
      </div>

      {/* ATTENDANCE PERCENTAGE */}
      <div className="attendance-progress">
        <div className="progress-header">
          <h4>Attendance Percentage</h4>
          <span>{summary.percentage}%</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${summary.percentage}%` }}
          />
        </div>
      </div>

      {/* HISTORY */}
      <div className="attendance-history">
        <h4>Attendance History</h4>

        {history.length === 0 ? (
          <p className="text-muted">No attendance records found</p>
        ) : (
          history.map((item, index) => (
            <div className="history-item" key={index}>
              {/* LEFT */}
              <div className="history-left">
                <span
                  className={`status-dot ${item.status.toLowerCase()}`}
                />
                <div>
                  <strong>
                    {new Date(item.date).toDateString()}
                  </strong>
                  <p>
                    {item.clockIn && item.clockOut
                      ? `${new Date(item.clockIn).toLocaleTimeString()} - 
                         ${new Date(item.clockOut).toLocaleTimeString()}`
                      : item.time || "Not Available"}
                  </p>
                </div>
              </div>

              {/* RIGHT */}
              <div className="history-right">
                <span
                  className={`badge ${item.status.toLowerCase()}`}
                >
                  {getStatusText(item.status)}
                </span>

                {item.workedHours !== undefined && (
                  <p>
                    Worked: {formatWorkedHours(item.workedHours)}
                  </p>
                )}

                {item.note && <p>{item.note}</p>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* SUMMARY CARD */
function Card({ title, value }) {
  return (
    <div className="attendance-card">
      <div className="card-icon">
        <FaCalendarAlt />
      </div>
      <div className="card-text">
        <span className="card-title">{title}</span>
        <strong className="card-value">{value}</strong>
      </div>
    </div>
  );
}
