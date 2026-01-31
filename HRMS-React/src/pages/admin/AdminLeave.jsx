import { useEffect, useState, useCallback } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/admin";

export default function AdminLeave() {
  const [leaves, setLeaves] = useState([]);
  const token = localStorage.getItem("token");

  // ✅ FETCH ALL LEAVES (pending + approved + rejected)
  const fetchLeaves = useCallback(async () => {
    try {
      const res = await axios.get(`${API}/leaves`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // Sort latest first
      const sortedLeaves = res.data.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setLeaves(sortedLeaves);
    } catch (err) {
      console.error("Failed to fetch leaves", err);
    }
  }, [token]);

  // ✅ CALL ON PAGE LOAD
  useEffect(() => {
    fetchLeaves();
  }, [fetchLeaves]);

  // ✅ APPROVE / REJECT (REFRESH LIST AFTER)
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `${API}/leaves/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchLeaves();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  return (
    <div className="container py-3">
      <h3 className="fw-bold mb-4">All Leave Requests</h3>

      {leaves.length === 0 && (
        <p className="text-muted">No leave requests available.</p>
      )}

      {leaves.map((leave) => (
        <div
          key={leave._id}
          className="card shadow-sm mb-3"
          style={{ borderLeft: `5px solid ${
            leave.status === "approved"
              ? "#198754"
              : leave.status === "rejected"
              ? "#dc3545"
              : "#ffc107"
          }` }}
        >
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="card-title mb-1">{leave.user?.name}</h5>
              <span
                className={`badge ${
                  leave.status === "approved"
                    ? "bg-success"
                    : leave.status === "rejected"
                    ? "bg-danger"
                    : "bg-warning text-dark"
                }`}
              >
                {leave.status.toUpperCase()}
              </span>
            </div>

            <p className="mb-1 text-muted">
              {new Date(leave.fromDate).toDateString()} →{" "}
              {new Date(leave.toDate).toDateString()}
            </p>

            <p className="mb-2">
              <strong>Reason:</strong> {leave.reason}
            </p>

            {/* ❌ Buttons only for pending leaves */}
            {leave.status === "pending" && (
              <div className="mt-2">
                <button
                  className="btn btn-success btn-sm me-2"
                  onClick={() => updateStatus(leave._id, "approved")}
                >
                  Approve
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => updateStatus(leave._id, "rejected")}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
