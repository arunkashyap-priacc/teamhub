import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaBars,
  FaHome,
  FaUserClock,
  FaChartLine,
  FaWallet,
  FaFileInvoice,
  FaClipboardList,
  FaCalendar,
  FaUserShield,
} from "react-icons/fa";

function Sidebar({ toggle, setToggle }) {
  const route = useLocation().pathname;

  const userRole = localStorage.getItem("role"); // ROLE FROM LOGIN

  const menu = [
    { to: "/dashboard", icon: <FaHome />, label: "Dashboard" },
    { to: "/clock", icon: <FaUserClock />, label: "Clock" },
    { to: "/attendance", icon: <FaUserClock />, label: "Attendance" },
    { to: "/performance", icon: <FaChartLine />, label: "Performance" },
    { to: "/wallet", icon: <FaWallet />, label: "Wallet" },
    { to: "/payslips", icon: <FaFileInvoice />, label: "Payslips" },
    { to: "/leave", icon: <FaClipboardList />, label: "Leave" },
    { to: "/holidays", icon: <FaCalendar />, label: "Holidays" },
  ];

  // ADMIN MENU
  const adminMenu = [
    { to: "/admin", icon: <FaUserShield />, label: "Admin Dashboard" },
    { to: "/admin/users", icon: <FaUserShield />, label: "Users" },
    { to: "/admin/attendance", icon: <FaUserShield />, label: "Attendance" },
    { to: "/admin/leaves", icon: <FaClipboardList />, label: "Leave Requests" },
    { to: "/admin/adminNotification", icon: <>🔔</>, label: "Send Notification" }, // ✅ Admin Notification
  ];

  const isMobile = window.innerWidth <= 768;

  const handleLinkClick = () => {
    if (isMobile) setToggle(false);
  };

  return (
    <div className={`sidebar ${toggle ? "open" : "close"}`}>
      <div className="toggle-btn" onClick={() => setToggle(!toggle)}>
        <FaBars size={22} />
      </div>

      <ul className="menu-list">
        {/* USER MENU */}
        {menu.map((item) => (
          <li key={item.to} className={route === item.to ? "active-link" : ""}>
            <Link to={item.to} onClick={handleLinkClick}>
              {item.icon} <span>{item.label}</span>
            </Link>
          </li>
        ))}

        {/* ADMIN MENU */}
        {userRole === "admin" && (
          <>
            <li className="menu-heading">ADMIN</li>

            {adminMenu.map((item) => (
              <li key={item.to} className={route === item.to ? "active-link" : ""}>
                <Link to={item.to} onClick={handleLinkClick}>
                  {item.icon} <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
  );
}

export default Sidebar;
