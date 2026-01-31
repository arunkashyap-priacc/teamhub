import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api/admin/users";

export default function AdminUserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState({
    employeeId: "",
    domain: "",
    designation: "",
    monthlySalary: "",
    dateOfJoining: "", // ✅ added
  });

  useEffect(() => {
    const fetchUser = async () => {
      const res = await axios.get(`${API}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUser({
        ...res.data,
        // ✅ Date format fix for input[type=date]
        dateOfJoining: res.data.dateOfJoining
          ? res.data.dateOfJoining.split("T")[0]
          : "",
      });
    };

    fetchUser();
  }, [id, token]);

  const handleChange = (key, value) => {
    setUser({ ...user, [key]: value });
  };

  const handleSave = async () => {
    await axios.put(`${API}/${id}`, user, {
      headers: { Authorization: `Bearer ${token}` },
    });

    alert("Employee details updated");
    navigate("/admin/users");
  };

  return (
    <div className="container-fluid px-4">
      <h3 className="fw-bold mb-4">Edit Employee Details</h3>

      {/* Text / Number Fields */}
      {[
        ["Employee ID", "employeeId", "text"],
        ["Domain", "domain", "text"],
        ["Designation", "designation", "text"],
        ["Monthly Salary", "monthlySalary", "number"],
      ].map(([label, key, type]) => (
        <div className="mb-3" key={key}>
          <label className="form-label">{label}</label>
          <input
            type={type}
            className="form-control"
            value={user[key] || ""}
            onChange={(e) => handleChange(key, e.target.value)}
          />
        </div>
      ))}

      {/* ✅ DATE OF JOINING */}
      <div className="mb-3">
        <label className="form-label">Date of Joining</label>
        <input
          type="date"
          className="form-control"
          value={user.dateOfJoining}
          onChange={(e) =>
            handleChange("dateOfJoining", e.target.value)
          }
        />
      </div>

      <button className="btn btn-success" onClick={handleSave}>
        Save
      </button>
    </div>
  );
}
