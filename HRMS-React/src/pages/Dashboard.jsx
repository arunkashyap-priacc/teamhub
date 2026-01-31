import React, { useEffect, useState } from "react";
import StatCard from "../components/StatCard";
import { FiCheckCircle, FiCalendar, FiStar } from "react-icons/fi";
import { AiOutlineWallet } from "react-icons/ai";
import axios from "axios";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const API = "http://localhost:5000/api/attendance";


export default function Dashboard() {
  const [today, setToday] = useState({});
  const token = localStorage.getItem("token");

  /* 🔄 Fetch today's attendance */
  useEffect(() => {
    const fetchTodayAttendance = async () => {
      try {
        const res = await axios.get(`${API}/today`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setToday(res.data || {});
      } catch (err) {
        console.log("No attendance for today");
      }
    };

    fetchTodayAttendance();
  }, [token]);

  const formatTime = (time) => {
    if (!time) return "--:--";
    return new Date(time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const todayDate = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });



  const [presentDays, setPresentDays] = useState(0);
  const [absentDays, setAbsentDays] = useState(0);
  const [monthlyChartData, setMonthlyChartData] = useState([]);


useEffect(() => {
  const fetchAttendanceSummary = async () => {
    try {
      const res = await axios.get(`${API}/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const summary = res.data.summary || {};

      setPresentDays(summary.present || 0);
      setAbsentDays(summary.absent || 0);
    } catch (err) {
      console.log("Dashboard attendance summary fetch failed");
    }
  };

  fetchAttendanceSummary();
}, [token]);




useEffect(() => {
  const fetchMonthlyChart = async () => {
    try {
      const res = await axios.get(`${API}/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const history = res.data.history || [];

      const now = new Date();
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();

      const monthData = history.filter((item) => {
        const d = new Date(item.date);
        return (
          d.getMonth() === currentMonth &&
          d.getFullYear() === currentYear
        );
      });

      const chartMap = {};

      monthData.forEach((item) => {
        const day = new Date(item.date).getDate();

        if (!chartMap[day]) {
          chartMap[day] = {
            day,
            present: 0,
            absent: 0,
          };
        }

        if (
          item.status === "PRESENT" ||
          item.status === "HALF_DAY"
        ) {
          chartMap[day].present = 1;
        }

        if (item.status === "ABSENT") {
          chartMap[day].absent = 1;
        }
      });

      const finalChartData = Object.values(chartMap).sort(
        (a, b) => a.day - b.day
      );

      setMonthlyChartData(finalChartData);
    } catch (err) {
      console.log("Monthly chart fetch failed");
    }
  };

  fetchMonthlyChart();
}, [token]);



  return (
    <div>
      {/* ================== TODAY STATUS ================== */}
      <div className="status-card mb-4">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h5 style={{ color: "rgba(255,255,255,0.95)", margin: 0 }}>
              Today's Status
            </h5>
            <div style={{ color: "rgba(255,255,255,0.9)" }}>
              {todayDate}
            </div>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.2)",
              width: 48,
              height: 48,
              borderRadius: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
            }}
          >
            ⏱
          </div>
        </div>

        <div className="row mt-4">
          {/* LOGIN */}
          <div className="col-md-6 mb-3">
            <div
              style={{
                background: "rgba(255,255,255,0.12)",
                padding: 18,
                borderRadius: 10,
              }}
            >
              <div style={{ fontSize: 13 }}>Login Time</div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>
                {formatTime(today.clockIn)}
              </div>
            </div>
          </div>

          {/* LOGOUT */}
          <div className="col-md-6 mb-3">
            <div
              style={{
                background: "rgba(255,255,255,0.12)",
                padding: 18,
                borderRadius: 10,
              }}
            >
              <div style={{ fontSize: 13 }}>Logout Time</div>
              <div style={{ fontSize: 24, fontWeight: 700 }}>
                {formatTime(today.clockOut)}
              </div>
            </div>
          </div>

          {/* STATUS */}
          <div className="col-12">
            <div
              style={{
                background: "rgba(255,255,255,0.12)",
                padding: 18,
                marginTop: 6,
                borderRadius: 10,
              }}
            >
              <div style={{ fontSize: 13 }}>Status</div>
              <div style={{ fontSize: 20, fontWeight: 700 }}>
                {today.status || "Not Marked"}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.85)" }}>
                Attendance Record
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================== STAT CARDS ================== */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <StatCard title="Present Days" value={presentDays}>
  <FiCheckCircle />
</StatCard>
        </div>
        <div className="col-md-3">
          <StatCard title="Absent Days" value={absentDays}>
  <FiCalendar />
</StatCard>
        </div>
        <div className="col-md-3">
          <StatCard title="Performance Score" value="0/5">
            <FiStar />
          </StatCard>
        </div>
        <div className="col-md-3">
          <StatCard title="Month Earnings" value="₹5,000">
            <AiOutlineWallet />
          </StatCard>
        </div>
      </div>


{/* ================= MONTHLY GRAPH ================= */}
      <div className="card p-3">
        <h6>Monthly Attendance (Real Data)</h6>

        <div style={{ width: "100%", height: 250 }}>
          <ResponsiveContainer>
            <LineChart data={monthlyChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis allowDecimals={false} />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="present"
                stroke="#22c55e"
                strokeWidth={3}
                name="Present"
              />

              <Line
                type="monotone"
                dataKey="absent"
                stroke="#ef4444"
                strokeWidth={3}
                name="Absent"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}




