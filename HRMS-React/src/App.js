import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

// USER PAGES
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import Performance from "./pages/Performance";
import Wallet from "./pages/Wallet";
import Payslips from "./pages/Payslips";
import Leave from "./pages/Leave";
import Holidays from "./pages/Holidays";
import Clock from "./pages/Clock";
import Profile from "./pages/Profile";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOtp from "./pages/VerifyOtp";
import ResetPassword from "./pages/ResetPassword";


// AUTH
import SignIn from "./pages/SignIn";
import Signup from "./pages/Signup";

// ADMIN PAGES
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminAttendance from "./pages/admin/AdminAttendance";
import AdminLeave from "./pages/admin/AdminLeave";
import AdminUserEdit from "./pages/admin/AdminUserEdit";
import AdminNotification from "./pages/admin/AdminNotification";

import ThemeProvider from "./context/ThemeProvider";

/* Layout Wrapper */
function LayoutWrapper() {
  const location = useLocation();
  const [userName, setUserName] = useState("");

  const isMobile = window.innerWidth <= 768;
  const [toggle, setToggle] = useState(!isMobile);

  const hideLayout = location.pathname === "/" || location.pathname === "/signin";

  // Load username on refresh
  useEffect(() => {
    const name = localStorage.getItem("name");
    if (name) setUserName(name);
  }, []);

  // hide sidebar/header on signin
  useEffect(() => {
    if (hideLayout) document.body.classList.add("signin-active");
    else document.body.classList.remove("signin-active");
  }, [hideLayout]);

  return (
    <div className="d-flex">
      {!hideLayout && <Sidebar toggle={toggle} setToggle={setToggle} />}

      <div className={`main-content ${hideLayout ? "" : toggle ? "expanded" : "collapsed"}`}>
        {!hideLayout && <Header userName={userName} />}

        <Routes>
          {/* PUBLIC */}
          <Route path="/" element={<SignIn setUserName={setUserName} />} />
          <Route path="/signin" element={<SignIn setUserName={setUserName} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
      
  <Route path="/verify-otp" element={<VerifyOtp />} />
  <Route path="/reset-password" element={<ResetPassword />} />



          {/* USER PROTECTED */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
          <Route path="/performance" element={<ProtectedRoute><Performance /></ProtectedRoute>} />
          <Route path="/wallet" element={<ProtectedRoute><Wallet /></ProtectedRoute>} />
          <Route path="/payslips" element={<ProtectedRoute><Payslips /></ProtectedRoute>} />
          <Route path="/leave" element={<ProtectedRoute><Leave /></ProtectedRoute>} />
          <Route path="/holidays" element={<ProtectedRoute><Holidays /></ProtectedRoute>} />
          <Route path="/clock" element={<ProtectedRoute><Clock /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

          {/* ADMIN PROTECTED */}
          <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/users" element={<ProtectedRoute><AdminUsers /></ProtectedRoute>} />
          <Route path="/admin/users/edit/:id" element={<ProtectedRoute><AdminUserEdit /></ProtectedRoute>} />
          <Route path="/admin/attendance" element={<ProtectedRoute><AdminAttendance /></ProtectedRoute>} />
          <Route path="/admin/leaves" element={<ProtectedRoute><AdminLeave /></ProtectedRoute>} />
          <Route path="/admin/adminNotification" element={<ProtectedRoute><AdminNotification /></ProtectedRoute>} />

          {/* FALLBACK */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </div>
  );
}

/* App Root */
export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <LayoutWrapper />
      </Router>
    </ThemeProvider>
  );
}
