import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="container py-4">
      <h2 className="fw-bold">Admin Dashboard</h2>
      <p className="text-muted">Manage users and attendance</p>

      <div className="d-flex gap-3 mt-4">
        <Link to="/admin/users" className="btn btn-primary">
          Manage Users
        </Link>

        <Link to="/admin/attendance" className="btn btn-success">
          View Attendance
        </Link>
      </div>
    </div>
  );
}
