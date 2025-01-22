// import { useEffect, useState } from "react";
// import { Button, Table, Spinner } from "flowbite-react";

// const DashHelpAdmin = () => {
//   const [complaints, setComplaints] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchComplaints();
//   }, []);

//   const fetchComplaints = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const res = await fetch("http://localhost:3000/api/get-all"); // Adjust the endpoint as needed
//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to fetch complaints.");
//       }

//       setComplaints(data.complaints);
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleResolve = async (id) => {
//     try {
//       const res = await fetch(`http://localhost:3000/api/help/resolve/${id}`, {
//         method: "PATCH",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.message || "Failed to update complaint status.");
//       }

//       // Update the complaint status in the UI
//       setComplaints((prev) =>
//         prev.map((complaint) =>
//           complaint._id === id ? { ...complaint, status: "Resolved" } : complaint
//         )
//       );
//     } catch (error) {
//       alert(error.message);
//     }
//   };

//   return (
//     <div className="min-h-screen mt-20">
//       <div className="p-4 max-w-5xl mx-auto">
//         <h1 className="text-3xl font-bold text-center mb-6">Admin Help Dashboard</h1>

//         {loading && (
//           <div className="text-center">
//             <Spinner size="lg" />
//           </div>
//         )}

//         {error && <p className="text-red-500 text-center">{error}</p>}

//         {!loading && complaints.length === 0 && (
//           <p className="text-gray-500 text-center">No complaints found.</p>
//         )}

//         {complaints.length > 0 && (
//           <Table className="mt-4">
//             <Table.Head>
//               <Table.HeadCell>Username</Table.HeadCell>
//               <Table.HeadCell>Complaint</Table.HeadCell>
//               <Table.HeadCell>Status</Table.HeadCell>
//               <Table.HeadCell>Actions</Table.HeadCell>
//             </Table.Head>
//             <Table.Body>
//               {complaints.map((complaint) => (
//                 <Table.Row key={complaint._id}>
//                   <Table.Cell>{complaint.username}</Table.Cell>
//                   <Table.Cell>{complaint.complaint}</Table.Cell>
//                   <Table.Cell>
//                     <span
//                       className={`px-2 py-1 rounded ${
//                         complaint.status === "Resolved"
//                           ? "bg-green-500 text-white"
//                           : "bg-yellow-500 text-black"
//                       }`}
//                     >
//                       {complaint.status || "Unresolved"}
//                     </span>
//                   </Table.Cell>
//                   <Table.Cell>
//                     <Button
//                       size="xs"
//                       onClick={() => handleResolve(complaint._id)}
//                       disabled={complaint.status === "Resolved"}
//                     >
//                       {complaint.status === "Resolved" ? "Resolved" : "Resolve"}
//                     </Button>
//                   </Table.Cell>
//                 </Table.Row>
//               ))}
//             </Table.Body>
//           </Table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DashHelpAdmin;


// // import { useState } from 'react';
// // import { Link } from 'react-router-dom';
// // import { Button, Label, TextInput, Spinner, Alert } from 'flowbite-react';
// // import { useDispatch, useSelector } from "react-redux";
// // import { sendHelpRequestStart, sendHelpRequestSuccess, sendHelpRequestFailure } from "../redux/help/helpSlice.js";

// // const Help = () => {
// //   const [formData, setFormData] = useState({});
// //   const dispatch = useDispatch();
// //   const { loading, error: errorMessage } = useSelector((state) => state.help);

// //   const handleChange = (e) => {
// //     setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     if (!formData.email || !formData.message) {
// //       return dispatch(sendHelpRequestFailure("Please fill all fields"));
// //     }

// //     try {
// //       dispatch(sendHelpRequestStart());

// //       // Update the URL to match the backend server's URL (port 3000)
// //       const res = await fetch("http://localhost:3000/api/help/send-request", {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //         body: JSON.stringify(formData),
// //       });

// //       const data = await res.json();

// //       if (data.success === false) {
// //         dispatch(sendHelpRequestFailure(data.message));
// //       }

// //       if (res.ok) {
// //         dispatch(sendHelpRequestSuccess(data));
// //         alert("Help request sent successfully!");
// //       }
// //     } catch (error) {
// //       dispatch(sendHelpRequestFailure(error.message));
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen mt-20">
// //       <div className="flex p-4 max-w-3xl mx-auto flex-col text-center">
// //         <div className="flex-1">
// //           <Link to="/" className="font-semibold dark:text-white text-4xl">
// //             <span style={{ color: '#9D8189' }}><b>HELP</b></span>
// //           </Link>
// //         </div>
// //       </div>

// //       <div className="flex p-6 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-7"
// //         style={{ backgroundColor: '#FFCAD4', marginTop: '30px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}>
        
// //         {/* Left */}
// //         <div className="flex-1">
// //           <Link to="/" className="font-semibold dark:text-white text-4xl">
// //             <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
// //               MIRAGE
// //             </span>
// //           </Link>
// //           <p className="text-sm mt-5 text-[3D3A4B]">
// //             Contact us if you need assistance or have questions.
// //           </p>
// //         </div>

// //         {/* Right */}
// //         <div className="flex-1">
// //           <form className="flex flex-col gap-4 p-6 border border-gray-300 rounded-lg bg-white shadow-lg"
// //             onSubmit={handleSubmit}>
            
// //             {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}

// //             <div>
// //               <Label value="Your email" />
// //               <TextInput
// //                 type="email"
// //                 placeholder="name@company.com"
// //                 id="email"
// //                 onChange={handleChange}
// //                 className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
// //               />
// //             </div>

// //             <div>
// //               <Label value="Your message" />
// //               <TextInput
// //                 type="text"
// //                 placeholder="Type your question or issue"
// //                 id="message"
// //                 onChange={handleChange}
// //                 className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
// //               />
// //             </div>

// //             <Button
// //               className="text-[#3D3A4B] hover:bg-[#FFCAD4] font-bold py-2 px-4 border-b-2 border-[#D8E2DC] hover:text-white transition duration-300"
// //               style={{ backgroundColor: '#F4ACB7' }}
// //               type="submit"
// //               disabled={loading}>
// //               {loading ? (
// //                 <>
// //                   <Spinner size="sm" />
// //                   <span className="pl-3">Loading...</span>
// //                 </>
// //               ) : ("Send Help Request")}
// //             </Button>

// //             <div className="flex gap-2 text-sm mt-5">
// //               <span>Need to go back?</span>
// //               <Link to="/dashboard" className="text-blue-500">Go Back</Link>
// //             </div>

// //           </form>

// //           {errorMessage && (
// //             <Alert className="mt-3" color="failure">
// //               {errorMessage}
// //             </Alert>
// //           )}
// //         </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default Help;
import { useEffect, useState } from "react";
import { Button, Table, Spinner } from "flowbite-react";

const DashHelpAdmin = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:3000/api/get-all"); // unauthorized error
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to fetch complaints.");
      }

      setComplaints(data.complaints);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/help/resolve/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to update complaint status.");
      }

      // Update the complaint status in the UI
      setComplaints((prev) =>
        prev.map((complaint) =>
          complaint._id === id ? { ...complaint, status: "resolved" } : complaint
        )
      );
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen mt-20">
      <div className="p-4 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-6">Admin Help Dashboard</h1>

        {loading && (
          <div className="text-center">
            <Spinner size="lg" />
          </div>
        )}

        {error && <p className="text-red-500 text-center">{error}</p>}

        {!loading && complaints.length === 0 && (
          <p className="text-gray-500 text-center">No complaints found.</p>
        )}

        {complaints.length > 0 && (
          <Table className="mt-4">
            <Table.Head>
              <Table.HeadCell>Email</Table.HeadCell>
              <Table.HeadCell>Complaint</Table.HeadCell>
              <Table.HeadCell>Status</Table.HeadCell>
              <Table.HeadCell>Actions</Table.HeadCell>
            </Table.Head>
            <Table.Body>
              {complaints.map((complaint) => (
                <Table.Row key={complaint._id}>
                  <Table.Cell>{complaint.email}</Table.Cell>
                  <Table.Cell>{complaint.message}</Table.Cell>
                  <Table.Cell>
                    <span
                      className={`px-2 py-1 rounded ${
                        complaint.status === "resolved"
                          ? "bg-green-500 text-white"
                          : "bg-yellow-500 text-black"
                      }`}
                    >
                      {complaint.status || "pending"}
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <Button
                      size="xs"
                      onClick={() => handleResolve(complaint._id)}
                      disabled={complaint.status === "resolved"}
                    >
                      {complaint.status === "resolved" ? "Resolved" : "Resolve"}
                    </Button>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        )}
      </div>
    </div>
  );
};

export default DashHelpAdmin;
