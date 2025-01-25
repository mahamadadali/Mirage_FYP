// // // import React from 'react';

// // // const SettingsPage = () => {
// // //   return (
// // //     <div>
// // //       <h1>Settings Page</h1>
// // //       {/* Add your settings content here */}
// // //     </div>
// // //   );
// // // };

// // // export default SettingsPage;
// // import React, { useEffect, useState } from 'react';
// // import { Button } from 'flowbite-react';

// // const SettingsPage = () => {
// //   const [collaborators, setCollaborators] = useState([]);
// //   const { currentUser } = useSelector((state) => state.user);
// //   const [userDocuments, setUserDocuments] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
  
 
// //   // Fetch collaborators
// //   useEffect(() => {
// //     const fetchCollaborators = async () => {
// //       try {
// //         const res = await fetch(`/api/document/getcollaborators/${documentId}`);
// //         const data = await res.json();
// //         if (!res.ok) {
// //           setError(data.message);
// //           return;
// //         }
// //         setCollaborators(data.collaborators);
// //         setLoading(false);
// //       } catch (error) {
// //         setError("Failed to fetch collaborators");
// //         setLoading(false);
// //       }
// //     };

// //     fetchCollaborators();
// //   }, [documentId]);

// //   // Handle removing a collaborator
// //   const handleRemoveCollaborator = async (collaboratorId) => {
// //     try {
// //       const res = await fetch(`/api/document/removeCollaborator/${documentId}/${collaboratorId}`, {
// //         method: 'DELETE',
// //       });

// //       const data = await res.json();
// //       if (!res.ok) {
// //         alert(data.message || 'Failed to remove collaborator');
// //         return;
// //       }

// //       // Remove collaborator from state
// //       setCollaborators(collaborators.filter(c => c._id !== collaboratorId));
// //       alert('Collaborator removed successfully');
// //     } catch (error) {
// //       alert('Error removing collaborator');
// //     }
// //   };

// //   return (
// //     <div className="p-3 max-w-3xl mx-auto min-h-screen">
// //       <h1 className="text-center text-3xl my-7 font-bold" style={{ color: "#9D8189" }}>
// //         Settings - Collaborators
// //       </h1>

// //       {loading ? (
// //         <p>Loading collaborators...</p>
// //       ) : error ? (
// //         <p className="text-red-500">{error}</p>
// //       ) : (
// //         <div className="overflow-x-auto">
// //           <table className="min-w-full table-auto">
// //             <thead>
// //               <tr>
// //                 <th className="px-4 py-2 text-left">Username</th>
// //                 <th className="px-4 py-2 text-left">Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {collaborators.map((collaborator) => (
// //                 <tr key={collaborator._id}>
// //                   <td className="px-4 py-2">{collaborator.username}</td>
// //                   <td className="px-4 py-2">
// //                     <Button
// //                       onClick={() => handleRemoveCollaborator(collaborator._id)}
// //                       style={{
// //                         backgroundColor: '#e74c3c', // Red background for remove
// //                         color: '#fff', // White text
// //                         padding: '8px 20px', // Padding for better button size
// //                       }}
// //                     >
// //                       Remove
// //                     </Button>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default SettingsPage;
// import React, { useEffect, useState } from 'react';
// import { Button } from 'flowbite-react';
// import { useSelector } from 'react-redux'; // Assuming you're using Redux

// const SettingsPage = ({ documentId }) => {
//   const [collaborators, setCollaborators] = useState([]);
//   const { currentUser } = useSelector((state) => state.user);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch collaborators
//   useEffect(() => {
//     const fetchCollaborators = async () => {
//       try {
//         const res = await fetch(`/api/document/getcollaborators/${documentId}`);
//         const data = await res.json();
//         if (!res.ok) {
//           setError(data.message);
//           return;
//         }
//         setCollaborators(data.collaborators);
//       } catch (error) {
//         setError("Failed to fetch collaborators");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (documentId) {
//       fetchCollaborators();
//     }
//   }, [documentId]);

//   // Handle removing a collaborator
//   const handleRemoveCollaborator = async (collaboratorId) => {
//     try {
//       const res = await fetch(`/api/document/removeCollaborator/${documentId}/${collaboratorId}`, {
//         method: 'DELETE',
//       });

//       const data = await res.json();
//       if (!res.ok) {
//         alert(data.message || 'Failed to remove collaborator');
//         return;
//       }

//       // Optimized state update
//       setCollaborators((prevCollaborators) =>
//         prevCollaborators.filter(c => c._id !== collaboratorId)
//       );
//       alert('Collaborator removed successfully');
//     } catch (error) {
//       alert('Error removing collaborator');
//     }
//   };

//   return (
//     <div className="p-3 max-w-3xl mx-auto min-h-screen">
//       <h1 className="text-center text-3xl my-7 font-bold" style={{ color: "#9D8189" }}>
//         Settings - Collaborators
//       </h1>

//       {loading ? (
//         <p>Loading collaborators...</p>
//       ) : error ? (
//         <p className="text-red-500">{error}</p>
//       ) : (
//         <div className="overflow-x-auto">
//           <table className="min-w-full table-auto">
//             <thead>
//               <tr>
//                 <th className="px-4 py-2 text-left">Username</th>
//                 <th className="px-4 py-2 text-left">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {collaborators.map((collaborator) => (
//                 <tr key={collaborator._id}>
//                   <td className="px-4 py-2">{collaborator.username}</td>
//                   <td className="px-4 py-2">
//                     <Button
//                       onClick={() => handleRemoveCollaborator(collaborator._id)}
//                       style={{
//                         backgroundColor: '#e74c3c', // Red background for remove
//                         color: '#fff', // White text
//                         padding: '8px 20px', // Padding for better button size
//                       }}
//                     >
//                       Remove
//                     </Button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SettingsPage;
import React, { useEffect, useState } from "react";
import { Button } from "flowbite-react";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";



const SettingsPage = () => {
  const { documentId } = useParams(); // Extract documentId from the URL
  console.log("Document ID from URL:", documentId); // Debugging
  const [collaborators, setCollaborators] = useState([]);
  const { currentUser } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  // Fetch collaborators
  useEffect(() => {
    
    //   console.log("useEffect triggered", documentId); // This will show if the documentId is passed properly.
    //   if (!documentId) {
    //     console.error("documentId is missing or invalid");
    //     setLoading(false);
    //     return;
    //   }
    // }, [documentId]);
    
    console.log("useEffect triggered", documentId); 
    if (!documentId) {
      console.error("documentId is missing or invalid");
      setLoading(false);
      return;
    }
    console.log("Document ID passed to SettingsPage:", documentId); // Check if the documentId is correctly passed as a prop

    const fetchCollaborators = async () => {
      try {
        console.log("Document ID:", documentId); // Debugging
        const res = await fetch(`/api/document/getcollaborators/${documentId}`);
        console.log("API Response:", res);

        const data = await res.json();
        console.log("API Data:", data);

        if (!res.ok) {
          setError(data.message || "Failed to fetch collaborators");
          return;
        }

        setCollaborators(data.collaborators);
      } catch (error) {
        console.error("Error fetching collaborators:", error);
        setError("Failed to fetch collaborators");
      } finally {
        setLoading(false);
      }
    };

    if (documentId) {
      fetchCollaborators();
    }
  }, [documentId]);

  // Handle removing a collaborator
  const handleRemoveCollaborator = async (collaboratorId) => {
    try {
      console.log("Removing collaborator with ID:", collaboratorId); // Debugging

      const res = await fetch(`/api/document/removeCollaborator/${documentId}/${collaboratorId}`, {
        method: "DELETE",
      });
      console.log("Remove Collaborator Response:", res);

      const data = await res.json();
      console.log("Remove Collaborator Data:", data);

      if (!res.ok) {
        alert(data.message || "Failed to remove collaborator");
        return;
      }

      // Update collaborators list
      setCollaborators((prevCollaborators) =>
        prevCollaborators.filter((c) => c._id !== collaboratorId)
      );
      alert("Collaborator removed successfully");
    } catch (error) {
      console.error("Error removing collaborator:", error);
      alert("Error removing collaborator");
    }
  };

  return (
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
      <h1
        className="text-center text-3xl my-7 font-bold"
        style={{ color: "#9D8189" }}
      >
        Settings - Collaborators
      </h1>

      {loading ? (
        <p>Loading collaborators...</p>
      ) : error ? (
        <p className="text-red-500">{error}</p>
      ) : collaborators.length === 0 ? (
        <p>No collaborators found for this document.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto border-collapse">
            <thead>
              <tr>
                <th className="px-4 py-2 text-left border-b">Username</th>
                <th className="px-4 py-2 text-left border-b">Email</th>
                <th className="px-4 py-2 text-left border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {collaborators.map((collaborator) => (
                <tr key={collaborator._id}>
                  <td className="px-4 py-2">{collaborator.username}</td>
                  <td className="px-4 py-2">{collaborator.email}</td>
                  <td className="px-4 py-2">
                    <Button
                      onClick={() => handleRemoveCollaborator(collaborator._id)}
                      style={{
                        backgroundColor: "#e74c3c", // Red background for remove
                        color: "#fff", // White text
                        padding: "8px 20px", // Padding for better button size
                      }}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
