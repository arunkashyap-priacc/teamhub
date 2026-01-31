// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function VerifyOtp() {
//   const [otp, setOtp] = useState("");
//   const navigate = useNavigate();

//   // ✅ GET EMAIL FROM LOCALSTORAGE
//   const email = localStorage.getItem("resetEmail");

//   const handleVerify = async (e) => {
//     e.preventDefault();

//     if (!email) {
//       alert("Email not found. Please restart forgot password.");
//       return;
//     }

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/otp/verify",
//         { email, otp }
//       );

//       alert(res.data.message);

//       // ✅ Go to reset password
//       navigate("/reset-password");
//     } catch (err) {
//       alert(err.response?.data?.message || "Invalid OTP");
//     }
//   };

//   return (
//     <form onSubmit={handleVerify}>
//       <h3>Verify OTP</h3>
//       <p>
//         OTP sent to <b>{email}</b>
//       </p>

//       <input
//         placeholder="Enter OTP"
//         value={otp}
//         onChange={(e) => setOtp(e.target.value)}
//         required
//       />

//       <button type="submit">Verify OTP</button>
//     </form>
//   );
// }
