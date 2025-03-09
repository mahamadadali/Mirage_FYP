// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const AdminPage = () => {
//   const [complaints, setComplaints] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchComplaints = async () => {
//       try {
//         const response = await axios.get('http://localhost:3000/api/get-all', { withCredentials: true });
//         setComplaints(response.data.complaints);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching complaints:', error);
//         setLoading(false);
//       }
//     };

//     fetchComplaints();
//   }, []);

//   const handleStatusChange = async (complaintId, newStatus) => {
//     try {
//       await axios.put(
//         `http://localhost:3000/api/help/update-status/${complaintId}`,
//         { status: newStatus },
//         { withCredentials: true }
//       );
//       setComplaints((prevComplaints) =>
//         prevComplaints.map((complaint) =>
//           complaint._id === complaintId ? { ...complaint, status: newStatus } : complaint
//         )
//       );
//     } catch (error) {
//       console.error('Error updating complaint status:', error);
//     }
//   };

//   if (loading) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div>
//       <h1>Admin - Help Requests</h1>
//       <table>
//         <thead>
//           <tr>
//             <th>Username</th>
//             <th>Help Request</th>
//             <th>Status</th>
//             <th>Action</th>
//           </tr>
//         </thead>
//         <tbody>
//           {complaints.map((complaint) => (
//             <tr key={complaint._id}>
//               <td>{complaint.username}</td>
//               <td>{complaint.complaint}</td>
//               <td>{complaint.status}</td>
//               <td>
//                 <button
//                   onClick={() =>
//                     handleStatusChange(complaint._id, complaint.status === 'pending' ? 'resolved' : 'pending')
//                   }
//                 >
//                   Mark as {complaint.status === 'pending' ? 'Resolved' : 'Pending'}
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default AdminPage;
