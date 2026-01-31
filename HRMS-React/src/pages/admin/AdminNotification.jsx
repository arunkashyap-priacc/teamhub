import { useState } from "react";
import axios from "axios";

export default function AdminNotification() {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");

  const sendNotification = async () => {
    if (!title || !message) {
      alert("Please fill all fields");
      return;
    }

    await axios.post(
      "http://localhost:5000/api/admin/notify-all",
      { title, message },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("Notification sent to all employees");
    setTitle("");
    setMessage("");
  };

  return (
    <div className="container mt-4">
      <h3>Send Notification to Employees</h3>

      <div className="card p-4 shadow-sm mt-3">
        <label>Title</label>
        <input
          className="form-control mb-3"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Office Notice"
        />

        <label>Message</label>
        <textarea
          className="form-control mb-3"
          rows="4"
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Write notification message..."
        />

        <button className="btn btn-primary" onClick={sendNotification}>
          Send Notification
        </button>
      </div>
    </div>
  );
}
