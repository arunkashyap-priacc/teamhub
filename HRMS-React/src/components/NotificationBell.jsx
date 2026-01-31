import { useEffect, useState } from "react";
import axios from "axios";
import { FaBell } from "react-icons/fa";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [list, setList] = useState([]);
  const token = localStorage.getItem("token");

  // 📥 Fetch notifications
  useEffect(() => {
    if (!token) return;

    axios
      .get("http://localhost:5000/api/notifications", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => {
        // Ensure latest notification comes first
        const sorted = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setList(sorted);
      })
      .catch(err => console.log(err));
  }, [token]);

  // 🔢 Count unread notifications
  const unreadCount = list.filter(n => !n.isRead).length;

  // ✅ Mark as read
  const markRead = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/notifications/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setList(prev =>
        prev.map(n =>
          n._id === id ? { ...n, isRead: true } : n
        )
      );
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ position: "relative" }}>
      {/* 🔔 Bell Icon */}
      <div
        style={{ cursor: "pointer", position: "relative" }}
        onClick={() => setOpen(!open)}
      >
        <FaBell size={22} />

        {unreadCount > 0 && (
          <span
            className="badge bg-danger"
            style={{
              position: "absolute",
              top: "-6px",
              right: "-6px",
              fontSize: "10px",
            }}
          >
            {unreadCount}
          </span>
        )}
      </div>

      {/* 📦 Notification Dropdown */}
      {open && (
        <div
          className="shadow bg-white rounded"
          style={{
            position: "absolute",
            right: 0,
            top: "35px",
            width: "320px",
            maxHeight: "350px",
            overflowY: "auto",
            zIndex: 1000,
          }}
        >
          <div className="p-3 border-bottom fw-bold">
            Notifications
          </div>

          {list.length === 0 && (
            <p className="p-3 text-muted mb-0">
              No notifications
            </p>
          )}

          {list.map((n, index) => {
            const isLatest = index === 0;

            return (
              <div
                key={n._id}
                onClick={() => markRead(n._id)}
                className="p-3 border-bottom"
                style={{
                  cursor: "pointer",
                  backgroundColor: isLatest
                    ? "#e8f0ff"
                    : n.isRead
                    ? "#f8f9fa"
                    : "#fff",
                  borderLeft: isLatest
                    ? "4px solid #0d6efd"
                    : "4px solid transparent",
                  fontWeight: isLatest ? "600" : "normal",
                }}
              >
                <div className="d-flex justify-content-between">
                  <b>{n.title}</b>

                  {/* 🆕 NEW badge */}
                  {isLatest && !n.isRead && (
                    <span className="badge bg-primary">
                      NEW
                    </span>
                  )}
                </div>

                <p className="mb-0 small">
                  {n.message}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
