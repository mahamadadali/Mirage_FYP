// import { useEffect, useState } from "react";
// import { Button, TextInput, Alert } from "flowbite-react";
// import { useNavigate } from "react-router-dom";

// const CreatePrompt = () => {
//   const [prompt, setPrompt] = useState("");
//   const [prompts, setPrompts] = useState([]);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   // Fetch prompts from the backend
//   useEffect(() => {
//     const fetchPrompts = async () => {
//       try {
//         const res = await fetch("/api/prompt");
//         const data = await res.json();
//         if (!res.ok) {
//           setError(data.message);
//           return;
//         }
//         setPrompts(data);
//       } catch (err) {
//         setError("Failed to load prompts");
//       }
//     };
//     fetchPrompts();
//   }, []);

//   // Handle prompt creation
//   const handleCreatePrompt = async () => {
//     if (!prompt.trim()) {
//       setError("Prompt cannot be empty.");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:3000/api/prompt/create", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ prompt }),
//       });

//       const data = await res.json();
//       if (!res.ok) {
//         setError(data.message);
//         return;
//       }

//       setPrompts([...prompts, data]); // Update UI with new prompt
//       setPrompt("");
//       setError(null);
//     } catch (error) {
//       setError("Something went wrong.");
//     }
//   };

//   // Handle using a prompt (navigates to CreatePoem page with selected prompt)
//   const handleUsePrompt = (selectedPrompt) => {
//     navigate("/create-poem", { state: { prompt: selectedPrompt } });
//   };

//   return (
//     <div className="p-3 max-w-3xl mx-auto min-h-screen">
//       <h1 className="text-center text-3xl my-7 font-bold" style={{ color: "#9D8189" }}>
//         Create a Prompt
//       </h1>

//       {/* Input Field for Prompt Creation */}
//       <div className="flex gap-4 mb-4">
//         <TextInput
//           type="text"
//           placeholder="Enter a writing prompt..."
//           value={prompt}
//           onChange={(e) => setPrompt(e.target.value)}
//           className="flex-1"
//         />
//         <Button
//           style={{ color: "white", backgroundColor: "#F4ACB7" }}
//           onClick={handleCreatePrompt}
//         >
//           Submit
//         </Button>
//       </div>

//       {error && <Alert className="mb-4" color="failure">{error}</Alert>}

//       {/* Display Existing Prompts */}
//       <div className="mt-6">
//         <h2 className="text-xl font-semibold mb-3">Available Prompts:</h2>
//         <div className="flex flex-col gap-3">
//           {prompts.length > 0 ? (
//             prompts.map((p) => (
//               <div key={p._id} className="flex justify-between items-center border p-3 rounded-lg shadow-sm">
//                 <span className="text-lg">{p.prompt}</span>
//                 <Button
//                   size="sm"
//                   style={{ backgroundColor: "#F4ACB7", color: "white" }}
//                   onClick={() => handleUsePrompt(p.prompt)}
//                 >
//                   Use Prompt
//                 </Button>
//               </div>
//             ))
//           ) : (
//             <p className="text-gray-500">No prompts available.</p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreatePrompt;
import { useEffect, useState } from "react";
import { Button, TextInput, Alert } from "flowbite-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux"; // Import Redux to get user data

const CreatePrompt = () => {
  const [prompt, setPrompt] = useState("");
  const [prompts, setPrompts] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const user = useSelector((state) => state.user.currentUser); // Get user from Redux

  // Fetch prompts from the backend
  useEffect(() => {
    const fetchPrompts = async () => {
      try {
        const res = await fetch("/api/prompt");
        const data = await res.json();
        if (!res.ok) {
          setError(data.message);
          return;
        }
        setPrompts(data);
      } catch (err) {
        setError("Failed to load prompts");
      }
    };
    fetchPrompts();
  }, []);

  // Handle prompt creation
  const handleCreatePrompt = async () => {
    if (!prompt.trim()) {
      setError("Prompt cannot be empty.");
      return;
    }

    if (!user) {
      setError("You must be logged in to create a prompt.");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/prompt/create", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`, // Ensure user authentication
        },
        body: JSON.stringify({
          prompt,
          userId: user._id,
          username: user.username, // Ensure username is included
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message);
        return;
      }

      setPrompts([...prompts, data]); // Update UI with new prompt
      setPrompt("");
      setError(null);
    } catch (error) {
      setError("Something went wrong.");
    }
  };

  // Handle using a prompt (navigates to CreatePoem page with selected prompt)
  const handleUsePrompt = (selectedPrompt) => {
    navigate("/create-poem", { state: { prompt: selectedPrompt } });
  };

  return (
    <div className="p-3 max-w-3xl mx-auto min-h-screen">
      <h1 className="text-center text-3xl my-7 font-bold" style={{ color: "#9D8189" }}>
        Create a Prompt
      </h1>

      {/* Input Field for Prompt Creation */}
      <div className="flex gap-4 mb-4">
        <TextInput
          type="text"
          placeholder="Enter a writing prompt..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="flex-1"
        />
        <Button
          style={{ color: "white", backgroundColor: "#F4ACB7" }}
          onClick={handleCreatePrompt}
        >
          Submit
        </Button>
      </div>

      {error && <Alert className="mb-4" color="failure">{error}</Alert>}

      {/* Display Existing Prompts */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-3">Available Prompts:</h2>
        <div className="flex flex-col gap-3">
          {prompts.length > 0 ? (
            prompts.map((p) => (
              <div key={p._id} className="flex justify-between items-center border p-3 rounded-lg shadow-sm">
                <span className="text-lg">{p.prompt}</span>
                <Button
                  size="sm"
                  style={{ backgroundColor: "#F4ACB7", color: "white" }}
                  onClick={() => handleUsePrompt(p.prompt)}
                >
                  Use Prompt
                </Button>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No prompts available.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePrompt;
