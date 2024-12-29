// import { Alert, Button, FileInput, Select, TextInput } from 'flowbite-react'
// import React, { useEffect, useState } from 'react'
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css';
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import { useSelector } from 'react-redux';

// const UpdateDocument = () => {

//   const [formData, setFormData] = useState({});
//   const [PublishError, setPublishError] = useState(null);
//   // const [socket, setSocket] = useState()
//   // const [quill, setQuill] = useState()

//   const { currentUser } = useSelector((state) => state.user);
 
//   const navigate = useNavigate();
//   const { documentId } = useParams();

//   // useEffect(() => {
//   //   const s = io("http://localhost:3001")
//   //   setSocket(s)

//   //   return () => {
//   //     s.disconnect()
//   //   }
//   // }, [])

//   useEffect(() => {
//     try {
//        const fetchDocument = async () => {
//         const res = await fetch(`/api/document/getdocuments?documentId=${documentId}`);
//         const data = await res.json();

//         if(!res.ok) {
//             console.log(data.message);
//             setPublishError(data.message);
//             return;
//         }

//         if(res.ok) {
//             setPublishError(null);
//             setFormData(data.documents[0]);
//         }
//        };
//        fetchDocument();

//     } catch (error) {
//       console.log(error.message);  
//     }
//   }, [documentId]);



//   const handleSubmit = async (e) => {
  
//     e.preventDefault();
   
//     try {
//       const res = await fetch(`/api/document/updatedocument/${formData._id}/${currentUser._id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json ();

//       if(!res.ok) {
//         setPublishError(data.message);
//         return;
//       }

//       if(res.ok) {
//         setPublishError(null);
//         navigate(`/document/${data.slug}`);
//       }

//     } catch (error) {
//       setPublishError('Something went wrong');
//     }
//   };

//   return (
//     <div className='p-3 max-w-3xl mx-auto min-h-screen'>
//       <h1 className="text-center text-3xl my-7 font-bold" style={{ color: '#9D8189' }}> 
//         Update your Document 
//         </h1>

//       <form className="flex flex-col gap-4" onSubmit={handleSubmit}>  

//         <div className="flex flex-col gap-4 sm:flex-row justify-between">
//           <TextInput 
//           type="text"
//           placeholder="Title"
//           required
//           id="title"
//           className="flex-1"
//           onChange={(e) => setFormData({...formData, title: e.target.value})}
//           value={formData.title}
//           />

//           <Select
//           onChange={(e) => setFormData({...formData, genres: e.target.value})}
//           value={formData.genres}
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
//         theme="snow"
//         className="h-72 mb-12"
//         required
//         onChange={(value) => {
//           setFormData({...formData, content: value});
//         }}
//         value={formData.content}
//         />

//         <Button type= "submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
//           Update Document
//         </Button>

//         { PublishError && (
//           <Alert className='mt-5' color='failure'>
//             {PublishError}
//           </Alert>
//         )}

// <Link to="/dashboard?tab=documents">
//           <Button 
//             type="button" 
//             style={{ 
//               color: 'white', 
//               backgroundColor: '#F4ACB7', 
//               display: 'flex', 
//               justifyContent: 'center', 
//               alignItems: 'center', 
//               width: '100%' 
//             }}
//           >
//            Back
//           </Button>
//         </Link>

//       </form>
     
//     </div>
//   )
// }

// export default UpdateDocument

import { Alert, Button, Select, TextInput } from 'flowbite-react';
import React, { useEffect, useState } from 'react';
import ReactQuill from 'react-quill';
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

  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const { documentId } = useParams();

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const res = await fetch(`/api/document/getdocuments?documentId=${documentId}`);
        const data = await res.json();
  
        console.log("API Response:", data); // Debugging: Log full API response
  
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
          console.log("Updated formData:", {
            title: document.title,
            genres: document.genres,
            content: document.content,
          }); // Debugging: Log filtered formData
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





























// faizan
// // import { Alert, Button, Select, TextInput } from 'flowbite-react';
// // import React, { useEffect, useRef, useState } from 'react';
// // import { Link, useNavigate, useParams } from 'react-router-dom';
// // import { useSelector } from 'react-redux';
// // import Quill from 'quill';
// // import 'quill/dist/quill.snow.css';
// // import { io } from 'socket.io-client';

// // const SAVE_INTERVAL_MS = 2000;
// // const TOOLBAR_OPTIONS = [
// //   [{ header: [1, 2, 3, 4, 5, 6, false] }],
// //   [{ font: [] }],
// //   [{ list: 'ordered' }, { list: 'bullet' }],
// //   ['bold', 'italic', 'underline'],
// //   [{ color: [] }, { background: [] }],
// //   [{ script: 'sub' }, { script: 'super' }],
// //   [{ align: [] }],
// //   ['image', 'blockquote', 'code-block'],
// //   ['clean'],
// // ];

// // const UpdateDocument = () => {
// //   const [formData, setFormData] = useState({});
// //   const [publishError, setPublishError] = useState(null);
// //   const [socket, setSocket] = useState(null);
// //   const [quill, setQuill] = useState(null);
// //   const wrapperRef = useRef();
// //   const { documentId } = useParams();
// //   const { currentUser } = useSelector((state) => state.user);
// //   const navigate = useNavigate();

// //   // Initialize socket connection
// //   useEffect(() => {
// //     const s = io('http://localhost:3000');
// //     setSocket(s);

// //     return () => {
// //       s.disconnect();
// //     };
// //   }, []);

// //   // Fetch initial document content
// //   useEffect(() => {
// //     if (!socket || !quill) return;

// //     socket.once('load-document', (document) => {
// //       quill.setContents(document);
// //       quill.enable();
// //     });

// //     socket.emit('get-document', documentId);
// //   }, [socket, quill, documentId]);

// //   // Save document periodically
// //   useEffect(() => {
// //     if (!socket || !quill) return;

// //     const interval = setInterval(() => {
// //       socket.emit('save-document', quill.getContents());
// //     }, SAVE_INTERVAL_MS);

// //     return () => {
// //       clearInterval(interval);
// //     };
// //   }, [socket, quill]);

// //   // Handle real-time updates
// //   useEffect(() => {
// //     if (!socket || !quill) return;

// //     const handler = (delta) => {
// //       quill.updateContents(delta);
// //     };

// //     socket.on('receive-changes', handler);

// //     return () => {
// //       socket.off('receive-changes', handler);
// //     };
// //   }, [socket, quill]);

// //   // Emit changes made by the user
// //   useEffect(() => {
// //     if (!socket || !quill) return;

// //     const handler = (delta, oldDelta, source) => {
// //       if (source !== 'user') return;
// //       socket.emit('send-changes', delta);
// //     };

// //     quill.on('text-change', handler);

// //     return () => {
// //       quill.off('text-change', handler);
// //     };
// //   }, [socket, quill]);

// //   // Initialize Quill editor
// //   useEffect(() => {
// //     if (wrapperRef.current == null) return;

// //     wrapperRef.current.innerHTML = '';
// //     const editor = document.createElement('div');
// //     wrapperRef.current.append(editor);

// //     const q = new Quill(editor, {
// //       theme: 'snow',
// //       modules: { toolbar: TOOLBAR_OPTIONS },
// //     });

// //     q.disable();
// //     q.setText('Loading...');
// //     setQuill(q);
// //   }, []);

// //   return (
// //     <div className="p-3 max-w-3xl mx-auto min-h-screen">
// //       <h1 className="text-center text-3xl my-7 font-bold" style={{ color: '#9D8189' }}>
// //         Update your Document
// //       </h1>
// //       <form className="flex flex-col gap-4">
// //         <div className="flex flex-col gap-4 sm:flex-row justify-between">
// //           <TextInput
// //             type="text"
// //             placeholder="Title"
// //             required
// //             id="title"
// //             className="flex-1"
// //             onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// //             value={formData.title || ''}
// //           />

// //           <Select
// //             onChange={(e) => setFormData({ ...formData, genres: e.target.value })}
// //             value={formData.genres || ''}
// //           >
// //             <option value="uncategorized">Select a Genre</option>
// //             <option value="classic">Classic</option>
// //             <option value="Nature">Nature</option>
// //             <option value="Inspirational">Inspirational</option>
// //             <option value="Romantic">Romantic</option>
// //             <option value="Modern">Modern</option>
// //             <option value="Haiku">Haiku</option>
// //             <option value="Narrative">Narrative</option>
// //             <option value="Free Verse">Free Verse</option>
// //           </Select>
// //         </div>

// //         <div className="editor-container" ref={wrapperRef}></div>

// //         <Button type="submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
// //           Update Document
// //         </Button>

// //         {publishError && (
// //           <Alert className="mt-5" color="failure">
// //             {publishError}
// //           </Alert>
// //         )}

// //         <Link to="/dashboard?tab=documents">
// //           <Button
// //             type="button"
// //             style={{
// //               color: 'white',
// //               backgroundColor: '#F4ACB7',
// //               display: 'flex',
// //               justifyContent: 'center',
// //               alignItems: 'center',
// //               width: '100%',
// //             }}
// //           >
// //             Back
// //           </Button>
// //         </Link>
// //       </form>
// //     </div>
// //   );
// // };

// // export default UpdateDocument;

// import { Alert, Button, Select, TextInput } from 'flowbite-react';
// import React, { useEffect, useRef, useState } from 'react';
// import { Link, useNavigate, useParams } from 'react-router-dom';
// import { useSelector } from 'react-redux';
// import Quill from 'quill';
// import 'quill/dist/quill.snow.css';
// import { io } from 'socket.io-client';

// const SAVE_INTERVAL_MS = 2000;
// const TOOLBAR_OPTIONS = [
//   [{ header: [1, 2, 3, 4, 5, 6, false] }],
//   [{ font: [] }],
//   [{ list: 'ordered' }, { list: 'bullet' }],
//   ['bold', 'italic', 'underline'],
//   [{ color: [] }, { background: [] }],
//   [{ script: 'sub' }, { script: 'super' }],
//   [{ align: [] }],
//   ['image', 'blockquote', 'code-block'],
//   ['clean'],
// ];

// const UpdateDocument = () => {
//   const [formData, setFormData] = useState({});
//   const [publishError, setPublishError] = useState(null);
//   const [socket, setSocket] = useState(null);
//   const [quill, setQuill] = useState(null);
//   const wrapperRef = useRef();
//   const { documentId } = useParams();
//   const { currentUser } = useSelector((state) => state.user);
//   const navigate = useNavigate();

//   // Initialize socket connection
//   useEffect(() => {
//     const s = io('http://localhost:3000');
//     setSocket(s);

//     return () => {
//       s.disconnect();
//     };
//   }, []);

//   // Fetch initial document content
//   useEffect(() => {
//     const fetchDocument = async () => {
//       try {
//         const res = await fetch(`/api/document/getdocuments?documentId=${documentId}`);
//         const data = await res.json();
//         if (!res.ok) {
//           setPublishError(data.message);
//           return;
//         }
//         setPublishError(null);
//         setFormData(data.documents[0]);
//       } catch (error) {
//         console.error('Error fetching document:', error);
//         setPublishError('Failed to load document');
//       }
//     };

//     fetchDocument();
//   }, [documentId]);

//   // Handle real-time updates
//   useEffect(() => {
//     if (!socket || !quill) return;

//     const handler = (delta) => {
//       quill.updateContents(delta);
//     };

//     socket.on('receive-changes', handler);

//     return () => {
//       socket.off('receive-changes', handler);
//     };
//   }, [socket, quill]);

//   // Emit changes made by the user
//   useEffect(() => {
//     if (!socket || !quill) return;

//     const handler = (delta, oldDelta, source) => {
//       if (source !== 'user') return;
//       socket.emit('send-changes', delta);
//     };

//     quill.on('text-change', handler);

//     return () => {
//       quill.off('text-change', handler);
//     };
//   }, [socket, quill]);

//   // // Initialize Quill editor
//   // useEffect(() => {
//   //   if (wrapperRef.current == null) return;

//   //   wrapperRef.current.innerHTML = '';
//   //   const editor = document.createElement('div');
//   //   wrapperRef.current.append(editor);

//   //   const q = new Quill(editor, {
//   //     theme: 'snow',
//   //     modules: { toolbar: TOOLBAR_OPTIONS },
//   //   });

//   //   q.disable();
//   //   q.setText('Loading...');
//   //   setQuill(q);
//   // }, []);

//   useEffect(() => {
//     if (wrapperRef.current == null) return;
  
//     wrapperRef.current.innerHTML = '';
//     const editor = document.createElement('div');
//     wrapperRef.current.append(editor);
  
//     const q = new Quill(editor, {
//       theme: 'snow',
//       modules: { toolbar: TOOLBAR_OPTIONS },
//     });
  
//     q.disable();
//     q.setText('Loading...'); // Initial loading message
  
//     setQuill(q);
  
//     // Once formData is available, set the content to Quill editor
//     if (formData && formData.title) {
//       q.enable(); // Enable editor once the content is loaded
//       // q.clipboard.dangerouslyPasteHTML(formData.title);
//       q.setContents(formData.title); // Assuming `content` holds the document's content in a format Quill can process
//     }
//   }, [formData]);  // This effect runs whenever `formData` changes (after fetching document)
  
  

//   // Handle form submit to update the document
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch(`/api/document/updatedocument/${formData._id}/${currentUser._id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         setPublishError(data.message);
//         return;
//       }

//       setPublishError(null);
//       navigate(`/document/${data.slug}`);
//     } catch (error) {
//       console.error('Error updating document:', error);
//       setPublishError('Something went wrong');
//     }
//   };

//   return (
//     <div className="p-3 max-w-3xl mx-auto min-h-screen">
//       <h1 className="text-center text-3xl my-7 font-bold" style={{ color: '#9D8189' }}>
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
//             value={formData.title || ''}
//           />

//           <Select
//             onChange={(e) => setFormData({ ...formData, genres: e.target.value })}
//             value={formData.genres || ''}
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

//         <div className="editor-container" ref={wrapperRef}></div>

//         <Button type="submit" style={{ color: 'white', backgroundColor: '#F4ACB7' }}>
//           Update Document
//         </Button>

//         {publishError && (
//           <Alert className="mt-5" color="failure">
//             {publishError}
//           </Alert>
//         )}

//         <Link to="/dashboard?tab=documents">
//           <Button
//             type="button"
//             style={{
//               color: 'white',
//               backgroundColor: '#F4ACB7',
//               display: 'flex',
//               justifyContent: 'center',
//               alignItems: 'center',
//               width: '100%',
//             }}
//           >
//             Back
//           </Button>
//         </Link>
//       </form>
//     </div>
//   );
// };

// export default UpdateDocument;
