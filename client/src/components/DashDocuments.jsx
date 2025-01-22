// import { Table, Modal, Button } from 'flowbite-react';
// import React, { useEffect, useState } from 'react';
// import { HiOutlineExclamationCircle } from 'react-icons/hi';
// import { useSelector } from 'react-redux';
// import { Link } from 'react-router-dom';

// const DashDocuments = () => {
//   const { currentUser } = useSelector((state) => state.user);
//   const [userDocuments, setUserDocuments] = useState([]);
//   const [collabDocuments, setCollabDocuments] = useState([]); // For collaboration requests
//   const [showMore, setShowMore] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [DocumentIdToDelete, setDocumentIdToDelete] = useState("");
//   const [usernames, setUsernames] = useState({});

//   // Fetch the user's documents and collaboration documents
//   useEffect(() => {
//     const fetchDocuments = async () => {
//       try {
//         const res = await fetch(`/api/document/getdocuments?userId=${currentUser?._id}&collaboratorId=${currentUser?._id}`);
//         const data = await res.json();

//         if (res.ok) {
//           setUserDocuments(data.documents);
//           if (data.documents.length < 9) {
//             setShowMore(false);
//           }
//         }
//       } catch (error) {
//         console.log(error.message);
//       }
//     };

//     const fetchCollabDocuments = async () => {
//       try {
//         const res = await fetch(`/api/document/getdocumentsforcollaboration?userId=${currentUser?._id}`);
//         const data = await res.json();

//         if (res.ok) {
//           setCollabDocuments(data);
//           // Fetch usernames for all collaborators
//           const usernamesData = {};
//           for (const doc of data) {
//             if (!usernamesData[doc.userId]) {
//               const username = await getUsername(doc.userId);
//               usernamesData[doc.userId] = username;
//             }
//           }
//           setUsernames(usernamesData);
//         }
//       } catch (error) {
//         console.log(error.message);
//       }
//     };

//     if (currentUser) {
//       fetchDocuments();
//       fetchCollabDocuments();
//     }
//   }, [currentUser]);

//   // Show more documents
//   const handleShowMore = async () => {
//     const startIndex = userDocuments.length;

//     try {
//       const res = await fetch(`/api/document/getdocuments?userId=${currentUser._id}&startIndex=${startIndex}`);
//       const data = await res.json();

//       if (res.ok) {
//         setUserDocuments((prev) => [...prev, ...data.documents]);
//         if (data.documents.length < 9) {
//           setShowMore(false);
//         }
//       }
//     } catch (error) {
//       console.log(error.message);
//     }
//   };

//   // Handle document deletion
//   const handleDeleteDocument = async () => {
//     setShowModal(false);

//     try {
//       const res = await fetch(`/api/document/deletedocument/${DocumentIdToDelete}/${currentUser._id}`, {
//         method: "DELETE",
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         console.log(data.message);
//       } else {
//         setUserDocuments((prev) =>
//           prev.filter((document) => document._id !== DocumentIdToDelete)
//         );
//       }
//     } catch (error) {
//       console.log(error.message);
//     }
//   };

//   // Get the user's username for the collaboration documents
//   const getUsername = async (userId) => {
//     try {
//       const res = await fetch(`/api/user/${userId}`);
//       const data = await res.json();

//       if (res.ok) {
//         return data.username;
//       }
//     } catch (error) {
//       console.log(error.message);
//     }
//   };

//   // Handle sending a collaboration request with notification
// const handleSendCollaborationRequest = async (documentId, ownerId) => {
//   try {
//     // Send a notification to the document owner
//     const res = await fetch(`/api/notifications/createNotification`, {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         receiver: ownerId, // Owner of the document
//         sender: currentUser._id, // Current user sending the request
//         doc: documentId, // Document ID
//         notification: "access_request", // Type of notification
//         message: `${currentUser.username} has requested access to collaborate on your document.`,
//       }),
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       alert(`Error: ${data.message}`);
//       return;
//     }

//     alert("Request to collaborate has been sent.");
//     setCollabDocuments((prev) => prev.filter((doc) => doc._id !== documentId)); // Remove the sent request
//   } catch (error) {
//     console.error("Error sending collaboration request:", error.message);
//     alert("Failed to send the request. Please try again later.");
//   }
// };


//   return (
//     <div className='table-auto overflow-x-scroll md:mx-auto p-5 scrollbar scrollbar-track-slate-100 scrollbar'>
//       {/* My Documents Table */}
//       {/* {currentUser && userDocuments.length > 0 ? (
//         <>
//           <h2 className="text-xl font-semibold">Your Drafts and Collaborations</h2><br />
//           <Table>
//             <Table.Head>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Post Title</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Genre</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Delete</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
//                 <span>Edit</span>
//               </Table.HeadCell>
//             </Table.Head>

//             {userDocuments.map((document) => (
//               <Table.Body className='divide-y' key={document._id}>
//                 <Table.Row className='bg-white dark:border-gray-700'>
//                   <Table.Cell>{new Date(document.updatedAt).toLocaleDateString()}</Table.Cell>
//                   <Table.Cell>
//                     <Link to={`/document/${document.slug}`} className="text-lg font-semibold hover:text-blue-500">
//                       {document.title}
//                     </Link>
//                   </Table.Cell>
//                   <Table.Cell>{document.genres}</Table.Cell>
//                   <Table.Cell>
//                     <span
//                       onClick={() => {
//                         setShowModal(true);
//                         setDocumentIdToDelete(document._id);
//                       }}
//                       className='font-medium text-red-500 hover:underline cursor-pointer'>
//                       Delete
//                     </span>
//                   </Table.Cell>
//                   <Table.Cell>
//                     <Link to={`/update-document/${document._id}`}>
//                       <span className='font-medium text-teal-500 hover:underline cursor-pointer'>Edit</span>
//                     </Link>
//                   </Table.Cell>
//                 </Table.Row>
//               </Table.Body>
//             ))}
//           </Table>

//           {showMore && (
//             <button className='w-full text-teal-500 self-center text-sm py-7' onClick={handleShowMore}>
//               Show More
//             </button>
//           )}
//         </>
//       ) : (
//         <p>You have not created any drafts yet</p>
//       )} */}

//       {/* Your Drafts and Collaborations Table */}
// {currentUser && userDocuments.length > 0 ? (
//   <>
//     <h2 className="text-xl font-semibold">Your Drafts and Collaborations</h2><br />
//     <Table>
//       <Table.Head>
//         <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
//         <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Post Title</Table.HeadCell>
//         <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Genre</Table.HeadCell>
//         <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Role</Table.HeadCell>
//         <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Delete</Table.HeadCell>
//         <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
//           <span>Edit</span>
//         </Table.HeadCell>
//       </Table.Head>

//       {userDocuments.map((document) => (
//         <Table.Body className="divide-y" key={document._id}>
//           <Table.Row className="bg-white dark:border-gray-700">
//             <Table.Cell>{new Date(document.updatedAt).toLocaleDateString()}</Table.Cell>
//             <Table.Cell>
//               <Link to={`/document/${document.slug}`} className="text-lg font-semibold hover:text-blue-500">
//                 {document.title}
//               </Link>
//             </Table.Cell>
//             <Table.Cell>{document.genres}</Table.Cell>
//             <Table.Cell>
//               {document.userId === currentUser._id
//                 ? "Owner"
//                 : document.collaboratorId?.includes(currentUser._id)
//                 ? "Collaborator"
//                 : "N/A"}
//             </Table.Cell>
//             <Table.Cell>
//               <span
//                 onClick={() => {
//                   setShowModal(true);
//                   setDocumentIdToDelete(document._id);
//                 }}
//                 className="font-medium text-red-500 hover:underline cursor-pointer"
//               >
//                 Delete
//               </span>
//             </Table.Cell>
//             <Table.Cell>
//               <Link to={`/update-document/${document._id}`}>
//                 <span className="font-medium text-teal-500 hover:underline cursor-pointer">Edit</span>
//               </Link>
//             </Table.Cell>
//           </Table.Row>
//         </Table.Body>
//       ))}
//     </Table>

//     {showMore && (
//       <button className="w-full text-teal-500 self-center text-sm py-7" onClick={handleShowMore}>
//         Show More
//       </button>
//     )}
//   </>
// ) : (
//   <p>You have not created any drafts yet</p>
// )}


//       {/* Collaboration Requests Table */}
//       <div className="mt-8">
//         <h2 className="text-xl font-semibold">Send a Collaboration Request</h2><br />
//         <Table>
//           <Table.Head>
//             <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
//             <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Title</Table.HeadCell>
//             <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Prompt</Table.HeadCell>
//             <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>User</Table.HeadCell>
//             <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Send Request</Table.HeadCell>
//           </Table.Head>

//           {collabDocuments.map((document) => (
//             <Table.Body className='divide-y' key={document._id}>
//               <Table.Row className='bg-white dark:border-gray-700'>
//                 <Table.Cell>{new Date(document.updatedAt).toLocaleDateString()}</Table.Cell>
//                 <Table.Cell>{document.title}</Table.Cell>
//                 <Table.Cell>{document.prompt}</Table.Cell>
//                 <Table.Cell>{usernames[document.userId]}</Table.Cell>
//                 <Table.Cell>
//                   <Button onClick={() => handleSendCollaborationRequest(document._id, document.userId)} color="blue">
//                     Send Request
//                   </Button>
//                 </Table.Cell>
//               </Table.Row>
//             </Table.Body>
//           ))}
//         </Table>
//       </div>

//       <Modal show={showModal} onClose={() => setShowModal(false)} popup size="md">
//         <Modal.Header />
//         <Modal.Body>
//           <div className="text-center">
//             <HiOutlineExclamationCircle className="h-14 w-14 text-gray-400 dark:text-gray-200 mb-4 mx-auto" />
//             <h3 className="mb-5 text-lg text-gray-500 dark:text-gray-400">
//               Are you sure You want to delete this Document?
//             </h3>
//             <div className="flex justify-center gap-4">
//               <Button color="gray" onClick={handleDeleteDocument}>
//                 Yes I'm Sure
//               </Button>
//               <Button color="gray" onClick={() => setShowModal(false)}>
//                 No, cancel
//               </Button>
//             </div>
//           </div>
//         </Modal.Body>
//       </Modal>
//     </div>
//   );
// };

// export default DashDocuments;
import { Table, Modal, Button } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import { HiOutlineExclamationCircle } from 'react-icons/hi';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const DashDocuments = () => {
  const { currentUser } = useSelector((state) => state.user);
  const [userDocuments, setUserDocuments] = useState([]);
  const [collabDocuments, setCollabDocuments] = useState([]); // For collaboration requests
  const [showMore, setShowMore] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [DocumentIdToDelete, setDocumentIdToDelete] = useState("");
  const [usernames, setUsernames] = useState({});

  // Fetch the user's documents and collaboration documents
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const res = await fetch(`/api/document/getdocuments?userId=${currentUser?._id}&collaboratorId=${currentUser?._id}`);
        const data = await res.json();

        if (res.ok) {
          setUserDocuments(data.documents);
          if (data.documents.length < 9) {
            setShowMore(false);
          }
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    const fetchCollabDocuments = async () => {
      try {
        const res = await fetch(`/api/document/getdocumentsforcollaboration?userId=${currentUser?._id}`);
        const data = await res.json();

        if (res.ok) {
          setCollabDocuments(data);
          // Fetch usernames for all collaborators
          const usernamesData = {};
          for (const doc of data) {
            if (!usernamesData[doc.userId]) {
              const username = await getUsername(doc.userId);
              usernamesData[doc.userId] = username;
            }
          }
          setUsernames(usernamesData);
        }
      } catch (error) {
        console.log(error.message);
      }
    };

    if (currentUser) {
      fetchDocuments();
      fetchCollabDocuments();
    }
  }, [currentUser]);

  // Show more documents
  const handleShowMore = async () => {
    const startIndex = userDocuments.length;

    try {
      const res = await fetch(`/api/document/getdocuments?userId=${currentUser._id}&startIndex=${startIndex}`);
      const data = await res.json();

      if (res.ok) {
        setUserDocuments((prev) => [...prev, ...data.documents]);
        if (data.documents.length < 9) {
          setShowMore(false);
        }
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // Handle document deletion
  const handleDeleteDocument = async () => {
    setShowModal(false);

    try {
      const res = await fetch(`/api/document/deletedocument/${DocumentIdToDelete}/${currentUser._id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        console.log(data.message);
      } else {
        setUserDocuments((prev) =>
          prev.filter((document) => document._id !== DocumentIdToDelete)
        );
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // Get the user's username for the collaboration documents
  const getUsername = async (userId) => {
    try {
      const res = await fetch(`/api/user/${userId}`);
      const data = await res.json();

      if (res.ok) {
        return data.username;
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  // Handle sending a collaboration request with notification
  const handleSendCollaborationRequest = async (documentId, ownerId) => {
    try {
      // Send a notification to the document owner
      const res = await fetch(`/api/notifications/createNotification`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          receiver: ownerId, // Owner of the document
          sender: currentUser._id, // Current user sending the request
          doc: documentId, // Document ID
          notification: "access_request", // Type of notification
          message: `${currentUser.username} has requested access to collaborate on your document.`,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(`Error: ${data.message}`);
        return;
      }

      alert("Request to collaborate has been sent.");
      setCollabDocuments((prev) => prev.filter((doc) => doc._id !== documentId)); // Remove the sent request
    } catch (error) {
      console.error("Error sending collaboration request:", error.message);
      alert("Failed to send the request. Please try again later.");
    }
  };

  return (
    <div className="table-auto overflow-x-scroll md:mx-auto p-5 scrollbar scrollbar-track-slate-100 scrollbar">
      {/* Your Drafts and Collaborations Table */}
      {currentUser && userDocuments.length > 0 ? (
        <>
          <h2 className="text-xl font-semibold">Your Drafts and Collaborations</h2><br />
          <Table>
            <Table.Head>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Post Title</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Genre</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Role</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Delete</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
                <span>Edit</span>
              </Table.HeadCell>
            </Table.Head>

            {userDocuments.map((document) => (
              <Table.Body className="divide-y" key={document._id}>
                <Table.Row className="bg-white dark:border-gray-700">
                  <Table.Cell>{new Date(document.updatedAt).toLocaleDateString()}</Table.Cell>
                  <Table.Cell>
                    <Link to={`/document/${document.slug}`} className="text-lg font-semibold hover:text-blue-500">
                      {document.title}
                    </Link>
                  </Table.Cell>
                  <Table.Cell>{document.genres}</Table.Cell>
                  <Table.Cell>
                    {document.userId === currentUser._id
                      ? "Owner"
                      : document.collaboratorId?.includes(currentUser._id)
                      ? "Collaborator"
                      : "N/A"}
                  </Table.Cell>
                  <Table.Cell>
                    <span
                      onClick={() => {
                        setShowModal(true);
                        setDocumentIdToDelete(document._id);
                      }}
                      className="font-medium text-red-500 hover:underline cursor-pointer"
                    >
                      Delete
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <Link to={`/update-document/${document._id}`}>
                      <span className="font-medium text-teal-500 hover:underline cursor-pointer">Edit</span>
                    </Link>
                  </Table.Cell>
                </Table.Row>
              </Table.Body>
            ))}
          </Table>

          {showMore && (
            <button className="w-full text-teal-500 self-center text-sm py-7" onClick={handleShowMore}>
              Show More
            </button>
          )}
        </>
      ) : (
        <p>You have not created any drafts yet</p>
      )}

      {/* Collaboration Requests Table */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold">Send a Collaboration Request</h2><br />
        <Table>
          <Table.Head>
            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Title</Table.HeadCell>
            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Prompt</Table.HeadCell>
            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>User</Table.HeadCell>
            <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Send Request</Table.HeadCell>
          </Table.Head>

          {collabDocuments.map((document) => (
            <Table.Body className="divide-y" key={document._id}>
              <Table.Row className="bg-white dark:border-gray-700">
                <Table.Cell>{new Date(document.updatedAt).toLocaleDateString()}</Table.Cell>
                <Table.Cell>{document.title}</Table.Cell>
                <Table.Cell>{document.prompt}</Table.Cell>
                <Table.Cell>{usernames[document.userId]}</Table.Cell>
                <Table.Cell>
                  <Button onClick={() => handleSendCollaborationRequest(document._id, document.userId)} color="blue">
                    Send Request
                  </Button>
                </Table.Cell>
              </Table.Row>
            </Table.Body>
          ))}
        </Table>
      </div>

      <Modal show={showModal} onClose={() => setShowModal(false)} popup size="md">
        <Modal.Header />
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="h-14 w-14 text-gray-400 dark:text-gray-200 mb-4 mx-auto" />
            <h3 className="mb-5 text-lg text-gray-500 dark:text-gray-400">
              Are you sure You want to delete this Document?
            </h3>
            <div className="flex justify-center gap-4">
              <Button color="gray" onClick={handleDeleteDocument}>
                Yes I'm Sure
              </Button>
              <Button color="gray" onClick={() => setShowModal(false)}>
                No, cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default DashDocuments;
