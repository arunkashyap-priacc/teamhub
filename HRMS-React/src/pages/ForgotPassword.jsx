// import { useState } from "react";
// import axios from "axios";

// export default function ForgotPassword() {
//   const [email, setEmail] = useState("");

//   const handleSendOtp = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/auth/forgot-password",
//         { email }
//       );
//       alert(res.data.message);
//       localStorage.setItem("resetEmail", email);
//       window.location.href = "/verify-otp";
//     } catch (err) {
//       alert(err.response?.data?.message);
//     }
//   };

//   return (
//     <form onSubmit={handleSendOtp}>
//       <h3>Forgot Password</h3>
//       <input
//         placeholder="Enter your email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         required
//       />
//       <button>Send OTP</button>
//     </form>
//   );
// }
