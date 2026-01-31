import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { FaCalendarAlt, FaPlusCircle } from "react-icons/fa";

const API = "http://localhost:5000/api/leaves";

function Leave() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reason, setReason] = useState("");
  const [leaveType, setLeaveType] = useState("CASUAL");

  const [leaveList, setLeaveList] = useState([]);
  const [balance, setBalance] = useState(null);

  const token = localStorage.getItem("token");

  // 🔄 Fetch my leaves + balance
  const fetchLeaves = useCallback(async () => {
    if (!token) return;

    try {
      const res = await axios.get(`${API}/my`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setLeaveList(Array.isArray(res.data.leaves) ? res.data.leaves : []);
      setBalance(res.data.balance || null);
    } catch (err) {
      console.error("Fetch leaves error:", err);
      setLeaveList([]);
      setBalance(null);
    }
  }, [token]);

  // 🚀 Load leaves on component mount
  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  // 📤 Submit leave request
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!fromDate || !toDate || !reason || !leaveType) {
      alert("All fields are required");
      return;
    }

    const from = new Date(fromDate);
    const to = new Date(toDate);
    const days = Math.ceil((to - from) / (1000 * 60 * 60 * 24)) + 1;

    // 🔴 CASUAL LEAVE CHECK
    if (leaveType === "CASUAL") {
      if (!balance) {
        alert("Fetching leave balance, please try again");
        return;
      }
      if (balance.remainingCasual < days) {
        alert(
          `Insufficient casual leave balance. You have ${balance.remainingCasual} days left`
        );
        return;
      }
    }

    try {
      await axios.post(
        `${API}/apply`,
        { fromDate, toDate, reason, leaveType },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Leave request submitted successfully");

      // reset form
      setFromDate("");
      setToDate("");
      setReason("");
      setLeaveType("CASUAL");

      fetchLeaves(); // 🔁 refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Failed to submit leave");
    }
  };

  return (
    <div className="container-fluid px-4 py-3">
      <h2 className="fw-bold">Request Leaves</h2>
      <p className="text-muted">
        Submit your leave requests and track their status
      </p>

      {/* ================= Leave Balance ================= */}
      {balance && (
        <div className="alert alert-info">
          <b>Casual Leave Balance:</b>{" "}
          {balance.remainingCasual} / {balance.totalCasual}
        </div>
      )}

      {/* ================= Leave Form ================= */}
      <div className="card shadow-sm mt-3">
        <div className="card-body">
          <h4 className="fw-bold mb-3">
            <FaCalendarAlt className="me-2" />
            Submit Leave Request
          </h4>

          <form onSubmit={handleSubmit}>
            {/* Leave Type */}
            <div className="mb-3">
              <label className="form-label">Leave Type</label>
              <select
                className="form-select"
                value={leaveType}
                onChange={(e) => setLeaveType(e.target.value)}
              >
                <option value="CASUAL">Casual Leave</option>
                <option value="FULL">Full Day Leave</option>
                <option value="HALF">Half Day Leave</option>
              </select>
            </div>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">From Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">To Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">Reason</label>
              <textarea
                className="form-control"
                rows="3"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              <FaPlusCircle className="me-2" />
              Submit Leave Request
            </button>
          </form>
        </div>
      </div>

      {/* ================= Leave List ================= */}
      <div className="card shadow-sm mt-4">
        <div className="card-body">
          <h4 className="fw-bold">My Leave Requests</h4>

          {leaveList.length === 0 ? (
            <p className="text-muted mt-2">No leave requests yet.</p>
          ) : (
            <table className="table table-hover mt-3">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>From</th>
                  <th>To</th>
                  <th>Reason</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {leaveList.map((leave) => (
                  <tr key={leave._id}>
                    <td>
                      <span className="badge bg-secondary">
                        {leave.leaveType}
                      </span>
                    </td>
                    <td>{leave.fromDate?.slice(0, 10)}</td>
                    <td>{leave.toDate?.slice(0, 10)}</td>
                    <td>{leave.reason}</td>
                    <td>
                      <span
                        className={`badge ${
                          leave.status === "approved"
                            ? "bg-success"
                            : leave.status === "rejected"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {leave.status?.toUpperCase()}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default Leave;
