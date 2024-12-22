import React, { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Import Quill's default theme
import { useLocation, useNavigate } from 'react-router-dom';
import { io } from 'socket.io-client';

const DocumentEditor = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Parse query parameters from the URL
  const params = new URLSearchParams(location.search);
  const docId = params.get('docId'); // Get docId from the query parameter
  const tab = params.get('tab'); // Get tab from the query parameter

  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Initialize socket connection
  const socket = io('http://localhost:3000'); // Replace with your backend URL

  useEffect(() => {
    // Fetch document data
    const fetchDocument = async () => {
      try {
        const response = await fetch(`/api/documents/${docId}`);
        const data = await response.json();
        setContent(data.content);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching document:', error);
        setIsLoading(false);
      }
    };

    if (docId) {
      fetchDocument();
    }

    // Join socket room
    socket.emit('join-document', docId);

    // Listen for real-time updates
    socket.on('document-updated', (updatedContent) => {
      setContent(updatedContent);
    });

    return () => {
      socket.emit('leave-document', docId);
      socket.disconnect();
    };
  }, [docId]);

  const handleEditorChange = (value) => {
    setContent(value);

    // Emit content changes to the server
    socket.emit('update-document', { docId, content: value });
  };

  const handleSave = async () => {
    try {
      const response = await fetch(`/api/documents/${docId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content }),
      });

      if (response.ok) {
        alert('Document saved successfully');
      } else {
        alert('Failed to save document');
      }
    } catch (error) {
      console.error('Error saving document:', error);
      alert('An error occurred while saving the document');
    }
  };

  const handleCancel = () => {
    navigate('/mydocuments'); // Navigate back to My Documents page
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="document-editor">
      <h1>Edit Document</h1>
      
      <div className="editor-container">
        <ReactQuill
          value={content}
          onChange={handleEditorChange}
          modules={{
            toolbar: [
              [{ header: '1' }, { header: '2' }, { font: [] }],
              [{ list: 'ordered' }, { list: 'bullet' }],
              ['bold', 'italic', 'underline'],
              ['link'],
              [{ align: [] }],
              ['image'],
              ['blockquote'],
              [{ script: 'sub' }, { script: 'super' }],
              ['code-block'],
            ],
          }}
        />
      </div>

      <div className="editor-actions">
        <button onClick={handleSave} className="btn-save">Save</button>
        <button onClick={handleCancel} className="btn-cancel">Cancel</button>
      </div>
    </div>
  );
};

export default DocumentEditor;


// import React, { useState, useEffect } from 'react';
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css'; // Import Quill's default theme
// import { useLocation, useNavigate } from 'react-router-dom';

// const DocumentEditor = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   // Parse query parameters from the URL
//   const params = new URLSearchParams(location.search);
//   const docId = params.get('docId');  // Get docId from the query parameter
//   const tab = params.get('tab');      // Get tab from the query parameter

//   const [content, setContent] = useState('');
//   const [isLoading, setIsLoading] = useState(true);
  
//   useEffect(() => {
//     const fetchDocument = async () => {
//       try {
//         // Fetch the document based on docId
//         const response = await fetch(`/api/documents/${docId}`);
//         const data = await response.json();
//         setContent(data.content);
//         setIsLoading(false);
//       } catch (error) {
//         console.error('Error fetching document:', error);
//       }
//     };

//     if (docId) {
//       fetchDocument();
//     }
//   }, [docId]);

//   const handleEditorChange = (value) => {
//     setContent(value);
//   };

//   const handleSave = async () => {
//     try {
//       const response = await fetch(`/api/documents/${docId}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({ content }),
//       });

//       if (response.ok) {
//         alert('Document saved successfully');
//       } else {
//         alert('Failed to save document');
//       }
//     } catch (error) {
//       console.error('Error saving document:', error);
//       alert('An error occurred while saving the document');
//     }
//   };

//   const handleCancel = () => {
//     navigate('/mydocuments');  // Navigate back to My Documents page
//   };

//   if (isLoading) {
//     return <div>Loading...</div>;
//   }

//   return (
//     <div className="document-editor">
//       <h1>Edit Document</h1>
      
//       <div className="editor-container">
//         <ReactQuill
//           value={content}
//           onChange={handleEditorChange}
//           modules={{
//             toolbar: [
//               [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
//               [{ 'list': 'ordered'}, { 'list': 'bullet' }],
//               ['bold', 'italic', 'underline'],
//               ['link'],
//               [{ 'align': [] }],
//               ['image'],
//               ['blockquote'],
//               [{ 'script': 'sub'}, { 'script': 'super' }],
//               ['code-block']
//             ]
//           }}
//         />
//       </div>

//       <div className="editor-actions">
//         <button onClick={handleSave} className="btn-save">Save</button>
//         <button onClick={handleCancel} className="btn-cancel">Cancel</button>
//       </div>
//     </div>
//   );
// };

// export default DocumentEditor;
