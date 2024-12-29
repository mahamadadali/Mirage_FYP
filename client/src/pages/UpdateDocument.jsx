import { Alert, Button, Select, TextInput } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
import { io } from 'socket.io-client';
import 'react-quill/dist/quill.snow.css';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';

const UpdateDocument = () => {
  const [formData, setFormData] = useState({
    title: "",
    genres: "uncategorized",
    content: "",
  });
  const [publishError, setPublishError] = useState(null);
  const [socket, setSocket] = useState(null);
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { documentId } = useParams();

  useEffect(() => {
    const s = io("http://localhost:3000");  // Connect to your backend socket server
    setSocket(s);

    return () => {
      s.disconnect();  // Clean up socket connection on unmount
    };
  }, []);

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const res = await fetch(`/api/document/getdocuments?documentId=${documentId}`);
        const data = await res.json();
  
        // console.log("API Response:", data); // Debugging: Log full API response
  
        if (!res.ok) {
          setPublishError(data.message);
          return;
        }
  
        if (data.documents && data.documents.length > 0) {
          const document = data.documents[0];
          setFormData({
            title: document.title || "",
            genres: document.genres || "uncategorized",
            content: document.content || "",
          });
          // console.log("Updated formData:", {
          //   title: document.title,
          //   genres: document.genres,
          //   content: document.content,
          // }); // Debugging: Log filtered formData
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
  
  // Handle real-time document updates from other users
  useEffect(() => {
    if (socket == null || formData.content == null) return;

    socket.on("load-document", (documentContent) => {
      setFormData((prev) => ({
        ...prev,
        content: documentContent,
      }));
    });

    socket.emit("get-document", documentId);

    // Listen for content changes and update the formData
    const handleReceiveChanges = (delta) => {
      console.log("Sending recieve change:", delta); 
      setFormData((prev) => ({
        ...prev,
        content: prev.content + delta,
      }));
    };
    
    socket.on("receive-changes", handleReceiveChanges);

    return () => {
      socket.off("receive-changes", handleReceiveChanges);
    };
  }, [socket, documentId]);

  // Emit changes when user edits content
  const handleChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      content: value,
    }));
    if (socket) {
      console.log("Sending content change:", value); 
      socket.emit("send-changes", value);  // Send changes to other users
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/document/updatedocument/${formData._id}/${currentUser._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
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

  return (
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
      <h1 className="text-center text-3xl my-7 font-bold" style={{ color: '#9D8189' }}>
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

        {/* <ReactQuill
          theme="snow"
          className="h-72 mb-12"
          required
          
          onChange={(value) => setFormData({ ...formData, content: value })}
          value={formData.content}
        /> */}

        <ReactQuill
          theme="snow"
          className="h-72 mb-12"
          required
          onChange={(value) => {
            console.log("Content updated:", value); // Debugging: Log ReactQuill value
            setFormData((prev) => ({ ...prev, content: value }));
          }}
          value={formData.content || ""}
        />


        <Button type="submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
          Update Document
        </Button>

        {publishError && (
          <Alert className="mt-5" color="failure">
            {publishError}
          </Alert>
        )}

        <Link to="/dashboard?tab=documents">
          <Button
            type="button"
            style={{
              color: 'white',
              backgroundColor: '#F4ACB7',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
            }}
          >
            Back
          </Button>
        </Link>
      </form>
    </div>
  );
};

export default UpdateDocument;



