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
import DashSidebar from '../components/DashSidebar';

const UpdateDocument = () => {
  const [formData, setFormData] = useState({
    title: "",
    genres: "uncategorized",
    content: "",
  });
  const [publishError, setPublishError] = useState(null);
  const [socket, setSocket] = useState(null);
  const quillRef = useRef(null); 
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { documentId } = useParams();
  const [showCollaboratorModal, setShowCollaboratorModal] = useState(false); 
  const [Documents, setDocuments] = useState([]);

  useEffect(() => {
    const s = io("http://localhost:3000"); 
    setSocket(s);

    return () => {
      s.disconnect(); 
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
    <div className="min-h-screen flex flex-col md:flex-row">
            {/* Sidebar */}
            <div className="md:w-56 md:flex-shrink-0">
                <DashSidebar />
            </div>
            <div className="p-3 w-[70%] mx-auto min-h-screen">

            <div className="mb-4 flex items-center" style={{ gap: '700px' }}>
  {/* Back button */}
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
       {/* Back button  <Button style={{ color: "white", backgroundColor: "#F4ACB7" }}>Publish</Button> */} 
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
    </div>
  );
};

export default UpdateDocument;
