// import { useState } from "react";
// import axios from "axios";

// export default function ResetPassword() {
//   const [password, setPassword] = useState("");
//   const email = localStorage.getItem("resetEmail");

//   const handleReset = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post(
//         "http://localhost:5000/api/auth/reset-password",
//         {
//           email,
//           newPassword: password,
//         }
//       );

//       alert(res.data.message);
//       localStorage.removeItem("resetEmail");
//       window.location.href = "/signin";
//     } catch (err) {
//       alert(err.response?.data?.message);
//     }
//   };

//   return (
//     <form onSubmit={handleReset}>
//       <h3>Reset Password</h3>
//       <input
//         type="password"
//         placeholder="New Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         required
//       />
//       <button>Reset Password</button>
//     </form>
//   );
// }
