import React, { useState, useEffect } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SignIn({ setUserName }) {
  const navigate = useNavigate();

  /* ---------------- COMMON ---------------- */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  /* ---------------- FLOW ---------------- */
  const [mode, setMode] = useState("login"); 
  // login | forgot | otp | reset

  /* ---------------- OTP ---------------- */
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [sendingOtp, setSendingOtp] = useState(false);

  /* ---------------- PREMIUM DOTS ---------------- */
  const dots = sendingOtp
    ? ".".repeat(Math.floor((Date.now() / 500) % 4))
    : "";

  /* ---------------- LOGIN ---------------- */
  const handleLogin = async () => {
    if (!email || !password) {
      setError("Please enter email and password");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("name", res.data.user.name);

      setUserName(res.data.user.name);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  /* ---------------- SEND OTP ---------------- */
  const sendOtp = async () => {
    if (!email) return alert("Please enter email");

    try {
      setSendingOtp(true);

      await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );

      localStorage.setItem("resetEmail", email);
      setMode("otp");
      setTimer(60);
    } catch (err) {
      alert(err.response?.data?.message);
    } finally {
      setSendingOtp(false);
    }
  };

  /* ---------------- VERIFY OTP ---------------- */
  const verifyOtp = async () => {
    try {
      await axios.post("http://localhost:5000/api/otp/verify", {
        email,
        otp,
      });
      setMode("reset");
    } catch (err) {
      alert(err.response?.data?.message || "Invalid OTP");
    }
  };

  /* ---------------- RESET PASSWORD ---------------- */
  const resetPassword = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/auth/reset-password",
        {
          email,
          newPassword: password,
        }
      );
      alert("Password reset successfully");
      setMode("login");
      setPassword("");
      setOtp("");
    } catch (err) {
      alert(err.response?.data?.message);
    }
  };

  /* ---------------- OTP TIMER ---------------- */
  useEffect(() => {
    if (mode === "otp" && timer > 0) {
      const i = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(i);
    }
  }, [mode, timer]);

  /* ---------------- UI ---------------- */
  return (
    <div className="signin-page">
      <div className="signin-card shadow-lg">
        <div className="theme-icon">🌙</div>
        <img src="/logo512.png" className="signin-logo" alt="logo" />
        <h2 className="signin-title">TeamHub</h2>
        <p className="signin-subtitle">
          Where your workday begins & ends
        </p>

        {/* FIXED HEIGHT PANEL */}
        <div style={{ minHeight: 220, transition: "all 0.3s ease" }}>
          {/* EMAIL */}
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control signin-input"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* LOGIN */}
          {mode === "login" && (
            <>
              <label className="form-label mt-3">Password</label>
              <div className="password-wrapper">
                <input
                  type={show ? "text" : "password"}
                  className="form-control signin-input"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span
                  className="eye-icon"
                  onClick={() => setShow(!show)}
                >
                  {show ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {error && (
                <p className="text-danger mt-2">{error}</p>
              )}

              <button
                className="btn btn-primary signin-btn mt-4"
                onClick={handleLogin}
              >
                Sign In
              </button>

              <p
                style={{ cursor: "pointer", color: "blue", marginTop: 12 }}
                onClick={() => setMode("forgot")}
              >
                Forgot Password?
              </p>
            </>
          )}

          {/* FORGOT */}
          {mode === "forgot" && (
            <>
              <button
                className="btn btn-primary signin-btn mt-4"
                onClick={sendOtp}
                disabled={sendingOtp}
              >
                {sendingOtp ? `Sending OTP${dots}` : "Send OTP"}
              </button>

              <p
                style={{ cursor: "pointer", marginTop: 12 }}
                onClick={() => setMode("login")}
              >
                ← Back to Login
              </p>
            </>
          )}

          {/* OTP */}
          {mode === "otp" && (
            <>
              <input
                className="form-control signin-input mt-3"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />

              <button
                className="btn btn-primary signin-btn mt-3"
                onClick={verifyOtp}
              >
                Verify OTP
              </button>

              <p className="mt-2 text-muted">
                {timer > 0
                  ? `Resend OTP in ${timer}s`
                  : (
                    <span
                      style={{ cursor: "pointer", color: "blue" }}
                      onClick={sendOtp}
                    >
                      Resend OTP
                    </span>
                  )}
              </p>
            </>
          )}

          {/* RESET */}
          {mode === "reset" && (
            <>
              <input
                type="password"
                className="form-control signin-input mt-3"
                placeholder="New Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                className="btn btn-primary signin-btn mt-3"
                onClick={resetPassword}
              >
                Reset Password
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
