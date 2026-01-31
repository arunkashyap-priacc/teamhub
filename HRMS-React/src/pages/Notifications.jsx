// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function Notifications() {
//   const [list, setList] = useState([]);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (!token) return;

//     axios
//       .get("http://localhost:5000/api/notifications", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then(res => setList(res.data))
//       .catch(err => console.log(err));

//   }, [token]); // ✅ FIX

//   const markRead = async (id) => {
//     await axios.put(
//       `http://localhost:5000/api/notifications/${id}/read`,
//       {},
//       { headers: { Authorization: `Bearer ${token}` } }
//     );

//     setList(prev =>
//       prev.map(n =>
//         n._id === id ? { ...n, isRead: true } : n
//       )
//     );
//   };

//   return (
//     <div className="container mt-4">
//       <h3>Notifications</h3>

//       {list.length === 0 && (
//         <p className="text-muted">No notifications</p>
//       )}

//       {list.map(n => (
//         <div
//           key={n._id}
//           className={`p-3 mb-2 border rounded ${n.isRead ? "bg-light" : "bg-warning"}`}
//           style={{ cursor: "pointer" }}
//           onClick={() => markRead(n._id)}
//         >
//           <b>{n.title}</b>
//           <p className="mb-0">{n.message}</p>
//         </div>
//       ))}
//     </div>
//   );
// }
