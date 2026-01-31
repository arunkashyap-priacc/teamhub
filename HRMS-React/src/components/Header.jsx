import React, { useContext } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeProvider";
import { useNavigate } from "react-router-dom";
import NotificationBell from "./NotificationBell";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  // Read username from localStorage
  const userName = localStorage.getItem("name");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/signin");
  };

  return (
    <div
      className={`header px-4 py-3 d-flex justify-content-between align-items-center
      ${theme === "light" ? "bg-white" : "bg-dark text-white"}`}
    >
      <h4 className="fw-bold m-0">
        Welcome back, {userName || "User"}!
      </h4>

      {/* RIGHT SIDE */}
      <div className="d-flex align-items-center gap-4">
        {/* 🔔 Notification */}
        <NotificationBell />

        {/* 🌙 Theme Toggle */}
        <button onClick={toggleTheme} className="btn border-0 rounded-circle">
          {theme === "light" ? <FaMoon /> : <FaSun color="orange" />}
        </button>

        {/* 👤 Profile */}
        <div
          className="d-flex align-items-center"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/profile")}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            width="40"
            className="rounded-circle"
            alt="profile"
          />
          <div className="ms-2">
            <p className="fw-bold m-0">{userName}</p>
            <small className="text-muted">Employee</small>
          </div>
        </div>

        {/* 🚪 Logout */}
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;
