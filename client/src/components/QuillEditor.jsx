import { useState, useEffect } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const QuillEditor = ({ initialContent = '', onChange, placeholder = 'Start typing...', readOnly = false }) => {
  const [editorContent, setEditorContent] = useState(initialContent);

  // Update the editor's state whenever initialContent changes
  useEffect(() => {
    setEditorContent(initialContent);
  }, [initialContent]);

  // Handle content changes
  const handleChange = (value) => {
    setEditorContent(value);
    if (onChange) {
      onChange(value); // Notify parent about changes
    }
  };

  return (
    <div>
      <ReactQuill
        value={editorContent}
        onChange={handleChange}
        readOnly={readOnly} // Set editor to read-only mode if specified
        placeholder={placeholder} // Set custom placeholder text
        className="h-96"
        modules={{
          toolbar: [
            [{ header: [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ list: 'ordered' }, { list: 'bullet' }],
            ['link', 'image'],
            [{ align: [] }],
            ['clean'], // Remove formatting
          ],
        }}
      />
    </div>
  );
};

export default QuillEditor;


// import { useState, useEffect } from 'react';
// import ReactQuill from 'react-quill';
// import 'react-quill/dist/quill.snow.css';

// const QuillEditor = ({ initialContent = '', onChange, placeholder = 'Start typing...', readOnly = false }) => {
//   const [editorContent, setEditorContent] = useState(initialContent);

//   // Update the editor's state whenever initialContent changes
//   useEffect(() => {
//     setEditorContent(initialContent);
//   }, [initialContent]);

//   // Handle content changes
//   const handleChange = (value) => {
//     setEditorContent(value);
//     if (onChange) {
//       onChange(value); // Notify parent about changes
//     }
//   };

//   return (
//     <div>
//       <ReactQuill
//         value={editorContent}
//         onChange={handleChange}
//         readOnly={readOnly} // Set editor to read-only mode if specified
//         placeholder={placeholder} // Set custom placeholder text
//         className="h-96"
//         modules={{
//           toolbar: [
//             [{ header: [1, 2, false] }],
//             ['bold', 'italic', 'underline', 'strike'],
//             [{ list: 'ordered' }, { list: 'bullet' }],
//             ['link', 'image'],
//             [{ align: [] }],
//             ['clean'], // Remove formatting
//           ],
//         }}
//       />
//     </div>
//   );
// };

// export default QuillEditor;
