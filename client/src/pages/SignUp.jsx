// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Button, Label, TextInput, Spinner, Alert } from "flowbite-react";
// import OAuth from "../components/OAuth.jsx";
// import PreferencesModal from "../components/PreferencesModal.jsx";

// const SignUp = () => {
//   const [formData, setFormData] = useState({});
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [showPreferencesModal, setShowPreferencesModal] = useState(false);
//   const [selectedPreferences, setSelectedPreferences] = useState([]);
  

//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.username || !formData.email || !formData.password) {
//       return setErrorMessage("All fields are required!");
//     }

//     try {
//       setLoading(true);
//       setErrorMessage(null);

//       const res = await fetch("/api/auth/signup", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (data.success === false) {
//         setLoading(false);
//         return setErrorMessage(data.message);
//       }

//       setLoading(false);

//       if (res.ok) {
//         setShowPreferencesModal(true); // Show preferences modal before navigating
//       }
//     } catch (error) {
//       setErrorMessage("An error occurred. Please try again.");
//       setLoading(false);
//     }
//   };

//   const handlePreferencesSubmit = async () => {
//     console.log("Function started");
//     console.log("email: "+ formData.email);
//     if (selectedPreferences.length === 0) {
//       return setErrorMessage("Please select at least one preference.");
//     }

//     try {
//       email: formData.email
//       console.log("Payload being sent:", { email, preferences: selectedPreferences });
//       await fetch("/api/user/update-preferences", {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//          email: formData.email,
//          preferences: selectedPreferences,
//         }),
//       });

//       navigate("/log-in");
//     } catch (error) {
//       setErrorMessage("Failed to save preferences. Please try again.");
//     }
//   };

//   return (
//     <div className="min-h-screen mt-20">
//       <div className="flex p-4 max-w-3xl mx-auto flex-col text-center">
//         <div className="flex-1">
//           <Link to="/" className="font-semibold dark:text-white text-4xl">
//             <span style={{ color: "#9D8189" }}>
//               <b>SIGN UP</b>
//             </span>
//           </Link>
//         </div>
//       </div>

//       <div
//         className="flex p-6 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-7"
//         style={{
//           backgroundColor: "#FFCAD4",
//           marginTop: "30px",
//           borderRadius: "10px",
//           boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
//         }}
//       >
//         {/* Left */}
//         <div className="flex-1">
//           <Link to="/" className="font-semibold dark:text-white text-4xl">
//             <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
//               MIRAGE
//             </span>
//           </Link>
//           <p className="text-sm mt-5 text-[#3D3A4B]">
//             Sign up to share your verses and discover inspiring poetry!
//           </p>
//         </div>

//         {/* Right */}
//         <div className="flex-1">
//           <form
//             className="flex flex-col gap-4 p-6 border border-gray-300 rounded-lg bg-white shadow-lg"
//             onSubmit={handleSubmit}
//           >
//             {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}

//             <div>
//               <Label value="Your username" />
//               <TextInput
//                 type="text"
//                 placeholder="Username"
//                 id="username"
//                 onChange={handleChange}
//                 className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
//               />
//             </div>

//             <div>
//               <Label value="Your email" />
//               <TextInput
//                 type="email"
//                 placeholder="name@company.com"
//                 id="email"
//                 onChange={handleChange}
//                 className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
//               />
//             </div>

//             <div>
//               <Label value="Your password" />
//               <TextInput
//                 type="password"
//                 placeholder="********"
//                 id="password"
//                 onChange={handleChange}
//                 className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
//               />
//             </div>

//             <Button
//               className="text-[#3D3A4B] hover:bg-[FFCAD4] font-bold py-2 px-4 border-b-2 border-[#D8E2DC] hover:text-white transition duration-300"
//               style={{ backgroundColor: "#F4ACB7" }}
//               type="submit"
//               disabled={loading}
//             >
//               {loading ? (
//                 <>
//                   <Spinner size="sm" />
//                   <span className="pl-3">Loading...</span>
//                 </>
//               ) : (
//                 "Sign Up"
//               )}
//             </Button>
//             <OAuth />

//             <div className="flex gap-2 text-sm mt-5">
//               <span> Already Have an Account?</span>
//               <Link to="/log-in" className="text-blue-500">
//                 Log In
//               </Link>
//             </div>

//             {errorMessage && (
//               <Alert className="mt-5" color="failure">
//                 {errorMessage}
//               </Alert>
//             )}
//           </form>
//         </div>
//       </div>

//       {showPreferencesModal && (
//         <PreferencesModal
//           email={formData.email}
//           selectedPreferences={selectedPreferences}
//           setSelectedPreferences={setSelectedPreferences}
//           onClose={handlePreferencesSubmit}
//         />
//       )}
//     </div>
//   );
// };

// export default SignUp;
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Label,
  TextInput,
  Spinner,
  Alert,
  Modal,
} from "flowbite-react";
// import OAuthSignup from "../components/OAuthSignup.jsx";
import OAuth from "../components/OAuth.jsx";

const SignUp = () => {
  const [formData, setFormData] = useState({});
  const [errorMessage, setErrorMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [selectedPreferences, setSelectedPreferences] = useState([]);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.email || !formData.password) {
      return setErrorMessage("All fields are required!");
    }

    try {
      setLoading(true);
      setErrorMessage(null);

      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success === false) {
        setLoading(false);
        return setErrorMessage(data.message);
      }

      setLoading(false);
      if (res.ok) {
        setShowPreferencesModal(true); // Show modal before redirect
      }
    } catch (error) {
      setErrorMessage("An error occurred. Please try again.");
      setLoading(false);
    }
  };

  const handlePreferencesSubmit = async () => {
    if (selectedPreferences.length === 0) {
      return setErrorMessage("Please select at least one preference.");
    }

    const preferences = selectedPreferences
      .filter((item) => item.startsWith("genre:"))
      .map((item) => item.split(":")[1]);

    const tonePreferences = selectedPreferences
      .filter((item) => item.startsWith("tone:"))
      .map((item) => item.split(":")[1]);

    const readingContext = selectedPreferences
      .filter((item) => item.startsWith("context:"))
      .map((item) => item.split(":")[1]);

    try {
      await fetch("/api/user/update-preferences", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          preferences,
          tonePreferences,
          readingContext,
        }),
      });

      navigate("/log-in");
    } catch (error) {
      setErrorMessage("Failed to save preferences. Please try again.");
    }
  };

  const tones = [
  "Melancholic",
  "Joyful",
  "Playful",
  "Gritty",
  "Hopeful",
  "Dreamy",
  "Mysterious",
  "Empowering",
  "Somber",
  "Wistful",
  "Tender",
  "Fiery"
];
  const genres = [
  "Romantic",
  "Free Verse",
  "Narrative",
  "Haiku",
  "Classic",
  "Inspirational",
  "Nature",
  "Spoken Word",
  "Lyrical",
  "Satirical",
  "Experimental"
];

  const contexts = [
  "Motivation",
  "Heartbreak",
  "Reflection",
  "Inspiration",
  "Loss",
  "New Beginnings",
  "Empowerment",
  "Gratitude",
  "Loneliness",
  "Self-Love",
  "Friendship",
  "Nature"
];

  const togglePreference = (type, value) => {
    const prefKey = `${type}:${value}`;
    setSelectedPreferences((prev) =>
      prev.includes(prefKey)
        ? prev.filter((item) => item !== prefKey)
        : [...prev, prefKey]
    );
  };

  const renderPill = (type, items) => (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => {
        const isSelected = selectedPreferences.includes(`${type}:${item}`);
        return (
          <button
            key={item}
            onClick={() => togglePreference(type, item)}
            className={`px-4 py-2 rounded-full text-sm font-semibold border transition duration-200 ${
              isSelected
                ? "bg-pink-400 text-white border-pink-500"
                : "bg-white text-pink-500 border-pink-300 hover:bg-pink-100"
            }`}
            type="button"
          >
            {item}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen mt-20">
      <div className="flex p-4 max-w-3xl mx-auto flex-col text-center">
        <div className="flex-1">
          <Link to="/" className="font-semibold dark:text-white text-4xl">
            <span style={{ color: "#9D8189" }}>
              <b>SIGN UP</b>
            </span>
          </Link>
        </div>
      </div>

      <div
        className="flex p-6 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-7"
        style={{
          backgroundColor: "#FFCAD4",
          marginTop: "30px",
          borderRadius: "10px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
        }}
      >
        <div className="flex-1">
          <Link to="/" className="font-semibold dark:text-white text-4xl">
            <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
              MIRAGE
            </span>
          </Link>
          <p className="text-sm mt-5 text-[#3D3A4B]">
            Sign up to share your verses and discover inspiring poetry!
          </p>
        </div>

        <div className="flex-1">
          <form
            className="flex flex-col gap-4 p-6 border border-gray-300 rounded-lg bg-white shadow-lg"
            onSubmit={handleSubmit}
          >
            {errorMessage && (
              <p className="text-red-500 text-sm">{errorMessage}</p>
            )}

            <div>
              <Label value="Your username" />
              <TextInput
                type="text"
                placeholder="Username"
                id="username"
                onChange={handleChange}
              />
            </div>

            <div>
              <Label value="Your email" />
              <TextInput
                type="email"
                placeholder="name@company.com"
                id="email"
                onChange={handleChange}
              />
            </div>

            <div>
              <Label value="Your password" />
              <TextInput
                type="password"
                placeholder="********"
                id="password"
                onChange={handleChange}
              />
            </div>

            <Button
              className="text-[#3D3A4B] hover:bg-[FFCAD4] font-bold py-2 px-4 border-b-2 border-[#D8E2DC] hover:text-white transition duration-300"
              style={{ backgroundColor: "#F4ACB7" }}
              type="submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner size="sm" />
                  <span className="pl-3">Loading...</span>
                </>
              ) : (
                "Sign Up"
              )}
            </Button>

            <OAuth />
            {/* <OAuthSignup
              setShowPreferencesModal={setShowPreferencesModal}
              setFormData={setFormData}
            /> */}


            <div className="flex gap-2 text-sm mt-5">
              <span> Already Have an Account?</span>
              <Link to="/log-in" className="text-blue-500">
                Log In
              </Link>
            </div>

            {errorMessage && (
              <Alert className="mt-5" color="failure">
                {errorMessage}
              </Alert>
            )}
          </form>
        </div>
      </div>

      {/* Preferences Modal */}
      {showPreferencesModal && (
        <Modal show={true} size="lg" onClose={() => {}} popup>
          <Modal.Header />
          <Modal.Body>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 text-center">
                Tell us what you love
              </h3>

              <div>
                <h4 className="text-md font-semibold text-gray-600 mb-2">
                  Tones
                </h4>
                {renderPill("tone", tones)}
              </div>

              <div>
                <h4 className="text-md font-semibold text-gray-600 mb-2">
                  Genres
                </h4>
                {renderPill("genre", genres)}
              </div>

              <div>
                <h4 className="text-md font-semibold text-gray-600 mb-2">
                  Contexts
                </h4>
                {renderPill("context", contexts)}
              </div>

              <div className="flex justify-end">
                <Button
                  onClick={handlePreferencesSubmit}
                  className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-5 py-2 rounded-lg transition"
                >
                  Save Preferences
                </Button>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      )}
    </div>
  );
};

export default SignUp;
