// import { Alert, Button, Select, TextInput } from 'flowbite-react';
// import React, { useEffect, useRef, useState } from 'react';
// import ReactQuill from 'react-quill';
// import { io } from 'socket.io-client';
// import 'react-quill/dist/quill.snow.css';
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import { Modal } from "flowbite-react";
// import { FaCog, FaPaperPlane } from "react-icons/fa";

// const UpdateDocument = () => {
//   const [formData, setFormData] = useState({
//     title: "",
//     genres: "uncategorized",
//     content: "",
//   });
//   const [publishError, setPublishError] = useState(null);
//   const [socket, setSocket] = useState(null);
//   const quillRef = useRef(null); // Reference to ReactQuill
//   const { currentUser } = useSelector((state) => state.user);
//   const navigate = useNavigate();
//   const { documentId } = useParams();
//   const [showCollaboratorModal, setShowCollaboratorModal] = useState(false); // Modal state
//    const [Documents, setDocuments] = useState([]);

//   useEffect(() => {
//     const s = io("http://localhost:3000"); // Connect to the backend socket server
//     setSocket(s);

//     return () => {
//       s.disconnect(); // Clean up socket connection on unmount
//     };
//   }, []);

//   useEffect(() => {
//     const fetchDocument = async () => {
//       try {
//         const res = await fetch(`/api/document/getdocuments?documentId=${documentId}`);
//         const data = await res.json();
//         // console.log("data: "+JSON.stringify(data));
//         // console.log("usr: "+JSON.stringify(currentUser));
//         console.log("API Response:", data);
//         if (!res.ok) {
//           setPublishError(data.message);
//           return;
//         }

//         if (data.documents && data.documents.length > 0) {
//           const document = data.documents[0];

//             // Log to verify that the document is set correctly
//             console.log("Document data:", document);

//             setDocuments(data.documents);  // Set documents state


//           // Check if the current user is the owner or collaborator
//           if (
//             document.userId !== currentUser._id &&
//             !document.collaboratorId.includes(currentUser._id)
//           ) {
//             setShowCollaboratorModal(true); // Show modal if not authorized
//             return;
//           }
  

//           setFormData({
//             title: document.title || "",
//             genres: document.genres || "uncategorized",
//             content: document.content || "",
//           });
//         } else {
//           setPublishError("Document not found.");
//         }
//       } catch (error) {
//         console.error("Error fetching document:", error.message);
//         setPublishError("Failed to fetch document data.");
//       }
//     };

//     fetchDocument();
//   }, [documentId]);

  
//   useEffect(() => {
//     console.log("Documents state:", Documents);
//   }, [Documents]); 

//   // Handle real-time updates
//   useEffect(() => {
//     if (socket == null || quillRef.current == null) return;

//     const editor = quillRef.current.getEditor(); // Get the Quill editor instance

//     // Load the initial document content
//     socket.on("load-document", (documentContent) => {
//       editor.setContents(editor.clipboard.convert(documentContent)); // Update editor content
//     });

//     // Emit an event to join the document room
//     socket.emit("get-document", documentId);

//     // Listen for changes from other clients
//     socket.on("receive-changes", (delta) => {
//       editor.updateContents(delta); // Apply the received changes
//     });

//     // Emit changes when the content is updated locally
//     const handleEditorChange = (delta, oldDelta, source) => {
//       console.log("source msg "+source);
//       if (source !== "user") return; // Only emit changes made by the user
//       socket.emit("send-changes", delta);
//     };

//     editor.on("text-change", handleEditorChange);

//     return () => {
//       editor.off("text-change", handleEditorChange);
//       socket.off("receive-changes");
//     };
//   }, [socket, documentId]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch(`/api/document/updatedocument/${documentId}/${currentUser._id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setPublishError(data.message);
//         return;
//       }

//       navigate(`/document/${data.slug}`);
//     } catch (error) {
//       setPublishError("Something went wrong");
//     }
//   };

//   const handleSettingsClick = () => {
//     navigate(`/settings/${documentId}`); // Navigate to the settings page when the button is clicked
//   };


//   return (
//     <div className="p-3 max-w-3xl mx-auto min-h-screen">
//       <h1 className="text-center text-3xl my-7 font-bold" style={{ color: "#9D8189" }}>
//         Update your Document
//       </h1>

//       <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
//         <div className="flex flex-col gap-4 sm:flex-row justify-between">
//           <TextInput
//             type="text"
//             placeholder="Title"
//             required
//             id="title"
//             className="flex-1"
//             onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//             value={formData.title}
//           />

//           <Select
//             onChange={(e) => setFormData({ ...formData, genres: e.target.value })}
//             value={formData.genres}
//           >
//             <option value="uncategorized">Select a Genre</option>
//             <option value="classic">Classic</option>
//             <option value="Nature">Nature</option>
//             <option value="Inspirational">Inspirational</option>
//             <option value="Romantic">Romantic</option>
//             <option value="Modern">Modern</option>
//             <option value="Haiku">Haiku</option>
//             <option value="Narrative">Narrative</option>
//             <option value="Free Verse">Free Verse</option>
//           </Select>
//         </div>

//         <ReactQuill
//           theme="snow"
//           className="h-72 mb-12"
//           ref={quillRef} // Attach the ref to ReactQuill
//           value={formData.content || ""}
//           onChange={(value) => setFormData((prev) => ({ ...prev, content: value }))}
//         />

//         {/* <Button type="submit" style={{ color: "white", backgroundColor: "#F4ACB7" }}>
//           Update Document
//         </Button>

//         {publishError && (
//           <Alert className="mt-5" color="failure">
//             {publishError}
//           </Alert>
//         )} */}

// <div
//   style={{
//     display: "flex",
//     justifyContent: "center",
//     gap: "20px",
//     marginTop: "20px",
//   }}
// >
//   {/* Update Document Button */}
//   <Button
//     type="submit"
//     style={{
//       color: "white",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       backgroundColor: "#F4ACB7",
//       padding: "5px 15px",
//       borderRadius: "5px",
//       fontSize: "14px",
//       height: "40px", // Consistent height
//     }}
//   >
//     Update
//   </Button>

//   {/* Publish Button */}
//   <Button
//     style={{
//       color: "white",
//       backgroundColor: "#F4ACB7",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       padding: "8px 20px",
//       borderRadius: "5px",
//       fontSize: "14px",
//       height: "40px", // Consistent height
//     }}
//   >
//     Publish
//   </Button>

//   {/* Settings Icon Button */}
//   <Button
//     style={{
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//       backgroundColor: "#F4ACB7",
//       color: "white",
//       borderRadius: "5px", // Match rectangular button style
//       width: "40px", // Width matches height for square shape
//       height: "40px", // Consistent height
//       fontSize: "20px",
//     }}
//     title="Settings"
//     onClick={handleSettingsClick}
//   >
//     <FaCog />
//   </Button>
// </div>


//         {/* here */}
//       </form>

//        {/* Collaborator Modal */}
// {/* Collaborator Modal */}
// <Modal show={showCollaboratorModal} onClose={() => navigate("/dashboard?tab=documents")}>
//   <Modal.Header>
//     Access Denied
//   </Modal.Header>
//   <Modal.Body>
//     <div className="text-center">
//       <p>You are not authorized to access or edit this document. Only collaborators can modify it.</p>
//     </div>
//   </Modal.Body>
//   <Modal.Footer style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
//     {/* Back to Dashboard Button with inline CSS */}
//     <Button
//       onClick={() => navigate("/dashboard?tab=documents")}
//       style={{
//         backgroundColor: '#007bff', // Blue background
//         color: '#fff', // White text
//         border: '1px solid #007bff', // Blue border
//         padding: '10px 20px', // Padding for better button size
//       }}
//     >
//       Back to Dashboard
//     </Button>
    
//     {/* Send Request Button with inline CSS */}
//     {/* <Button
//       variant="primary"
//       onClick={() => {
//         alert("Request to access this document has been sent.");
//       }}
//       style={{
//         backgroundColor: '#28a745', // Green background
//         color: '#fff', // White text
//         border: '1px solid #28a745', // Green border
//         padding: '10px 20px', // Padding for better button size
//       }}
//     >
//       Send Request
//     </Button> */}

// <Button
//   variant="primary"
//   onClick={async () => {
//     try {
//       // Assuming the receiver (document owner) is the userId of the document
//       const receiverId = Documents.length > 0 ? Documents[0].userId : null;
//       if (!receiverId) {
//         alert("Document owner not found.");
//         return;
//       }
//       const response = await fetch(`/api/notifications/createNotification`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           receiver: receiverId, // Receiver is the document owner
//           sender: currentUser._id, // Sender is the current user
//           doc: documentId, // Document ID
//           notification: "access_request", // Type of notification
//           message: `${currentUser.username} has requested access to edit the document.`,
//         }),
//       });
//       console.log(JSON.stringify(response.body));
//       const data = await response.json();

//       if (!response.ok) {
//         alert(`Error: ${data.message}`);
//         return;
//       }

//       alert("Request to access this document has been sent.");
//     } catch (error) {
//       console.error("Error sending request:", error.message);
//       alert("Failed to send request. Please try again later.");
//     }
//   }}
//   style={{
//     backgroundColor: "#28a745", // Green background
//     color: "#fff", // White text
//     border: "1px solid #28a745", // Green border
//     padding: "10px 20px", // Padding for better button size
//   }}
// >
//   Send Request
// </Button>

//   </Modal.Footer>
// </Modal>
//     </div>
//   );
// };

// export default UpdateDocument;
import { Alert, Button, Select, TextInput } from 'flowbite-react';
import React, { useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill';
import { io } from 'socket.io-client';
import 'react-quill/dist/quill.snow.css';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Modal } from "flowbite-react";
import { FaCog, FaPaperPlane } from "react-icons/fa";
import { IoIosArrowBack } from 'react-icons/io';

const UpdateDocument = () => {
  const [formData, setFormData] = useState({
    title: "",
    genres: "uncategorized",
    content: "",
  });
  const [publishError, setPublishError] = useState(null);
  const [socket, setSocket] = useState(null);
  const quillRef = useRef(null); // Reference to ReactQuill
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { documentId } = useParams();
  const [showCollaboratorModal, setShowCollaboratorModal] = useState(false); // Modal state
  const [Documents, setDocuments] = useState([]);

  useEffect(() => {
    const s = io("http://localhost:3000"); // Connect to the backend socket server
    setSocket(s);

    return () => {
      s.disconnect(); // Clean up socket connection on unmount
    };
  }, []);

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const res = await fetch(`/api/document/getdocuments?documentId=${documentId}`);
        const data = await res.json();
        console.log("API Response:", data);
        if (!res.ok) {
          setPublishError(data.message);
          return;
        }

        if (data.documents && data.documents.length > 0) {
          const document = data.documents[0];
          console.log("Document data:", document);
          setDocuments(data.documents);

          if (
            document.userId !== currentUser._id &&
            !document.collaboratorId.includes(currentUser._id)
          ) {
            setShowCollaboratorModal(true);
            return;
          }

          setFormData({
            title: document.title || "",
            genres: document.genres || "uncategorized",
            content: document.content || "",
          });
        } else {
          setPublishError("Document not found.");
        }
      } catch (error) {
        console.error("Error fetching document:", error.message);
        setPublishError("Failed to fetch document data.");
      }
    };

    fetchDocument();
  }, [documentId]);

  useEffect(() => {
    if (socket == null || quillRef.current == null) return;

    const editor = quillRef.current.getEditor();

    socket.on("load-document", (documentContent) => {
      editor.setContents(editor.clipboard.convert(documentContent));
    });

    socket.emit("get-document", documentId);

    socket.on("receive-changes", (delta) => {
      editor.updateContents(delta);
    });

    const handleEditorChange = (delta, oldDelta, source) => {
      if (source !== "user") return;
      socket.emit("send-changes", delta);
    };

    editor.on("text-change", handleEditorChange);

    return () => {
      editor.off("text-change", handleEditorChange);
      socket.off("receive-changes");
    };
  }, [socket, documentId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/document/updatedocument/${documentId}/${currentUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setPublishError(data.message);
        return;
      }
      navigate(`/document/${data.slug}`);
    } catch (error) {
      setPublishError("Something went wrong");
    }
  };

  const handleSettingsClick = () => {
    navigate(`/settings/${documentId}`);
  };

  const handleBack = () => {
    navigate(-1); // Navigates to the previous page
  };

  return (
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
      {/* Back button */}
      <div className="mb-4">
        <button
          onClick={handleBack}
          className="flex items-center text-[#3D3A4B] text-s"
        >
          <IoIosArrowBack className="mr-2" />
          Back
        </button>
      </div>

      <h1 className="text-center text-3xl my-7 font-bold" style={{ color: "#9D8189" }}>
        Update your Document
      </h1>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 sm:flex-row justify-between">
          <TextInput
            type="text"
            placeholder="Title"
            required
            id="title"
            className="flex-1"
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            value={formData.title}
          />

          <Select
            onChange={(e) => setFormData({ ...formData, genres: e.target.value })}
            value={formData.genres}
          >
            <option value="uncategorized">Select a Genre</option>
            <option value="classic">Classic</option>
            <option value="Nature">Nature</option>
            <option value="Inspirational">Inspirational</option>
            <option value="Romantic">Romantic</option>
            <option value="Modern">Modern</option>
            <option value="Haiku">Haiku</option>
            <option value="Narrative">Narrative</option>
            <option value="Free Verse">Free Verse</option>
          </Select>
        </div>

        <ReactQuill
          theme="snow"
          className="h-72 mb-12"
          ref={quillRef}
          value={formData.content || ""}
          onChange={(value) => setFormData((prev) => ({ ...prev, content: value }))}
        />

        <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "20px" }}>
          <Button type="submit" style={{ color: "white", backgroundColor: "#F4ACB7" }}>Update</Button>
          <Button style={{ color: "white", backgroundColor: "#F4ACB7" }}>Publish</Button>
          <Button style={{ backgroundColor: "#F4ACB7", color: "white" }} onClick={handleSettingsClick}>
            <FaCog />
          </Button>
        </div>
      </form>

      <Modal show={showCollaboratorModal} onClose={() => navigate("/dashboard?tab=documents")}>
        <Modal.Header>Access Denied</Modal.Header>
        <Modal.Body>
          <p>You are not authorized to access or edit this document. Only collaborators can modify it.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => navigate("/dashboard?tab=documents")} style={{ backgroundColor: "#007bff", color: "#fff" }}>Back to Dashboard</Button>
          <Button
            onClick={async () => {
              try {
                const receiverId = Documents.length > 0 ? Documents[0].userId : null;
                if (!receiverId) {
                  alert("Document owner not found.");
                  return;
                }
                const response = await fetch(`/api/notifications/createNotification`, {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    receiver: receiverId,
                    sender: currentUser._id,
                    doc: documentId,
                    notification: "access_request",
                    message: `${currentUser.username} has requested access to edit the document.`,
                  }),
                });
                if (!response.ok) {
                  alert(`Error: ${response.statusText}`);
                  return;
                }
                alert("Request to access this document has been sent.");
              } catch (error) {
                console.error("Error sending request:", error.message);
                alert("Failed to send request.");
              }
            }}
            style={{ backgroundColor: "#28a745", color: "#fff" }}
          >
            Send Request
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default UpdateDocument;
