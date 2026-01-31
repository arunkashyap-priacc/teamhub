import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/admin";

export default function AdminAttendance() {
  const [records, setRecords] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`${API}/attendance`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setRecords(res.data))
      .catch(err => alert("Unauthorized"));
  }, []);

  return (
    <div className="container py-4">
      <h3 className="fw-bold">Attendance Records</h3>

      <table className="table mt-3">
        <thead>
          <tr>
            <th>User</th>
            <th>Date</th>
            <th>Status</th>
            <th>Hours</th>
          </tr>
        </thead>
        <tbody>
          {records.map(a => (
            <tr key={a._id}>
              <td>{a.user?.name}</td>
              <td>{new Date(a.date).toDateString()}</td>
              <td>
                <span className="badge bg-info">{a.status}</span>
              </td>
              <td>{a.workedHours?.toFixed(2) || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
