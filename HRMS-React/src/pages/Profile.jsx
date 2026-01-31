import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api/user/profile";

// ✅ Date formatter
const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("en-GB"); // DD/MM/YYYY
};

export default function Profile() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [backupUser, setBackupUser] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProfile = async () => {
      const res = await axios.get(API, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data);
      setBackupUser(res.data);
    };

    if (token) fetchProfile();
  }, [token]);

  const handleEdit = () => {
    setBackupUser(user);
    setEditMode(true);
  };

  const handleCancel = () => {
    setUser(backupUser);
    setEditMode(false);
  };

  const handleSave = async () => {
    await axios.put(API, user, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEditMode(false);
    alert("Profile updated successfully");
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="container-fluid px-4 py-3">
      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/dashboard")}
      >
        ← Back to Dashboard
      </button>

      <h2 className="fw-bold mb-4">My Profile</h2>

      <div className="row g-4">
        {/* ================= LEFT PROFILE CARD ================= */}
        <div className="col-md-4">
          <div className="card shadow-sm text-center p-4 h-100">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              width="120"
              className="rounded-circle mb-3"
              alt="avatar"
            />

            <h4>{user.name}</h4>
            <p className="text-muted">{user.email}</p>

            <hr />

            <p><b>Employee ID:</b> {user.employeeId || "-"}</p>
            <p><b>Domain:</b> {user.domain || "-"}</p>
            <p><b>Designation:</b> {user.designation || "-"}</p>

            {/* ✅ DATE OF JOINING */}
            <p>
              <b>Date of Joining:</b>{" "}
              {formatDate(user.dateOfJoining)}
            </p>

            <span className="badge bg-success mt-2">
              ₹ {user.monthlySalary || "-"} / month
            </span>
          </div>
        </div>

        {/* ================= RIGHT SIDE FORM ================= */}
        <div className="col-md-8">
          <div className="card shadow-sm p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="mb-0">Personal Details</h5>

              {!editMode && (
                <button
                  className="btn btn-outline-primary"
                  onClick={handleEdit}
                >
                  Edit
                </button>
              )}
            </div>

            <div className="row">
              {[
                ["Name", "name"],
                ["Email", "email"],
                ["Phone", "phone"],
                ["DOB", "dob"],
                ["Address 1", "address1"],
                ["Address 2", "address2"],
                ["City", "city"],
                ["State", "state"],
                ["Country", "country"],
                ["Pincode", "pincode"],
              ].map(([label, key]) => (
                <div className="col-md-6 mb-3" key={key}>
                  <label className="form-label">{label}</label>
                  <input
                    className="form-control"
                    value={user[key] || ""}
                    disabled={!editMode || key === "email" || key === "name"}
                    onChange={(e) =>
                      setUser({ ...user, [key]: e.target.value })
                    }
                  />
                </div>
              ))}
            </div>

            {editMode && (
              <div className="d-flex gap-2 mt-3">
                <button className="btn btn-success" onClick={handleSave}>
                  Save
                </button>
                <button className="btn btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
