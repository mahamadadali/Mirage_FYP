// import { Table, Modal, Button } from 'flowbite-react';
// import React, { useEffect, useState } from 'react';
// import { HiOutlineExclamationCircle } from 'react-icons/hi';
// import { MdPadding } from 'react-icons/md';
// import { useSelector } from 'react-redux';
// import { Link } from 'react-router-dom';

// const DashDocuments = () => {
//   const { currentUser } = useSelector((state) => state.user);
//   const [userDocuments, setUserDocuments] = useState([]);
//   const [showMore, setShowMore] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [DocumentIdToDelete, setDocumentIdToDelete] = useState("");

//   useEffect(() => {
//     const fetchDocuments = async () => {
//       try {
//         const res = await fetch(`/api/document/getdocuments?userId=${currentUser?._id}`);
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
//     if (currentUser) {
//       fetchDocuments();
//     }
//   }, [currentUser]);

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

//   // Function to get the first two lines of the document content
//   const getPreviewContent = (content) => {
//     const sanitizedContent = content.replace(/<[^>]*>/g, ''); // Remove HTML tags
//     const lines = sanitizedContent.replace(/\r?\n|\r/g, '\n').trim().split('\n'); // Normalize line breaks
//     return lines.slice(0, 2).join('\n'); // Get the first two lines
//   };

//   return (
//     <div className='table-auto overflow-x-scroll md:mx-auto p-5 scrollbar scrollbar-track-slate-100 scrollbar'>
//       {/*  */}
//       <div>
//       {currentUser  && !currentUser.isAdmin && ( // Check if the user is logged in and not an admin
//               <Link to="/create-poem">
//                 <Button 
//                   type="button" 
//                   style={{ 
//                     color: 'white', 
//                     backgroundColor: '#F4ACB7', 
//                     display: 'flex', 
//                     justifyContent: 'center', 
//                     alignItems: 'center', 
//                     width: '100%' 
//                   }}
//                 >
//                   Create a Poem
//                 </Button>
//               </Link>
//             )}
//           </div>
//           {/*  */}
//           <br />
//       {currentUser && userDocuments.length > 0 ? (
//         <>
//           <Table>
//             <Table.Head>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Post Title</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Genre</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Delete</Table.HeadCell>
//               <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
//                 <span> Edit</span>
//               </Table.HeadCell>
//             </Table.Head>

//             {userDocuments.map((document) => (
//               <Table.Body className='divide-y' key={document._id}>
//                 <Table.Row className='bg-white dark:border-gray-700'>
//                   <Table.Cell>
//                     {new Date(document.updatedAt).toLocaleDateString()}
//                   </Table.Cell>

//                   <Table.Cell>
//                     <Link to={`/document/${document.slug}`} className="text-lg font-semibold hover:text-blue-500">
//                       {document.title}
//                     </Link>

                  
//                   </Table.Cell>

//                   <Table.Cell>
//                     {document.genres}
//                   </Table.Cell>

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
//       ) : (<p>You have not created any drafts yet</p>)}

//       <Modal
//         show={showModal}
//         onClose={() => setShowModal(false)}
//         popup
//         size="md"
//       >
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
        const res = await fetch(`/api/document/getdocuments?userId=${currentUser?._id}`);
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
        const res = await fetch(`/api/document/getdocumentsforcollaboration`);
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

  // Handle sending a collaboration request
  const handleSendCollaborationRequest = async (documentId) => {
    try {
      const res = await fetch(`/api/document/collaborate/${documentId}`, {
        method: "POST",
        body: JSON.stringify({ userId: currentUser._id }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        alert("Collaboration request sent!");
        setCollabDocuments((prev) => prev.filter((doc) => doc._id !== documentId)); // Remove sent request from the table
      } else {
        alert("Error sending request");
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

  return (
    <div className='table-auto overflow-x-scroll md:mx-auto p-5 scrollbar scrollbar-track-slate-100 scrollbar'>
      {/* My Documents Table */}
      {currentUser && userDocuments.length > 0 ? (
        <>
          <h2 className="text-xl font-semibold">Your Drafts and Collaborations</h2><br />
          <Table>
            <Table.Head>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Date Updated</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Post Title</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Genre</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>Delete</Table.HeadCell>
              <Table.HeadCell style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
                <span>Edit</span>
              </Table.HeadCell>
            </Table.Head>

            {userDocuments.map((document) => (
              <Table.Body className='divide-y' key={document._id}>
                <Table.Row className='bg-white dark:border-gray-700'>
                  <Table.Cell>{new Date(document.updatedAt).toLocaleDateString()}</Table.Cell>
                  <Table.Cell>
                    <Link to={`/document/${document.slug}`} className="text-lg font-semibold hover:text-blue-500">
                      {document.title}
                    </Link>
                  </Table.Cell>
                  <Table.Cell>{document.genres}</Table.Cell>
                  <Table.Cell>
                    <span
                      onClick={() => {
                        setShowModal(true);
                        setDocumentIdToDelete(document._id);
                      }}
                      className='font-medium text-red-500 hover:underline cursor-pointer'>
                      Delete
                    </span>
                  </Table.Cell>
                  <Table.Cell>
                    <Link to={`/update-document/${document._id}`}>
                      <span className='font-medium text-teal-500 hover:underline cursor-pointer'>Edit</span>
                    </Link>
                  </Table.Cell>
                </Table.Row>
              </Table.Body>
            ))}
          </Table>

          {showMore && (
            <button className='w-full text-teal-500 self-center text-sm py-7' onClick={handleShowMore}>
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
            <Table.Body className='divide-y' key={document._id}>
              <Table.Row className='bg-white dark:border-gray-700'>
                <Table.Cell>{new Date(document.updatedAt).toLocaleDateString()}</Table.Cell>
                <Table.Cell>{document.title}</Table.Cell>
                <Table.Cell>{document.prompt}</Table.Cell>
                <Table.Cell>{usernames[document.userId]}</Table.Cell>
                <Table.Cell>
                  <Button onClick={() => handleSendCollaborationRequest(document._id)} color="blue">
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
