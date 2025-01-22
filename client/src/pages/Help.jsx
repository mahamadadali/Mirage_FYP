// import { IoIosArrowBack } from 'react-icons/io';
// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Button, Label, TextInput, Spinner, Alert } from 'flowbite-react';
// import { useDispatch, useSelector } from "react-redux";
// import { sendHelpRequestStart, sendHelpRequestSuccess, sendHelpRequestFailure } from "../redux/help/helpSlice.js";
// import DashSidebar from '../components/DashSidebar';

// const Help = () => {
//   const [formData, setFormData] = useState({});
//   const dispatch = useDispatch();
//   const { loading, error: errorMessage } = useSelector((state) => state.help);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.email || !formData.message) {
//       return dispatch(sendHelpRequestFailure("Please fill all fields"));
//     }

//     try {
//       dispatch(sendHelpRequestStart());

//       // Update the URL to match the backend server's URL (port 3000)
//       const res = await fetch("http://localhost:3000/api/help/send-request", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(formData),
//       });

//       const data = await res.json();

//       if (data.success === false) {
//         dispatch(sendHelpRequestFailure(data.message));
//       }

//       if (res.ok) {
//         dispatch(sendHelpRequestSuccess(data));
//         alert("Help request sent successfully!");
//       }
//     } catch (error) {
//       dispatch(sendHelpRequestFailure(error.message));
//     }
//   };

//   const handleBack = () => {
//     navigate(-1); // Navigate back to the previous page
//   };

//   return (
//            {/* Back Button */}
//            <div className="mb-4">
//             <button
//               onClick={handleBack}
//               className="flex items-center text-[#3D3A4B] text-lg font-bold"
//             >
//               <IoIosArrowBack className="mr-2" /> {/* Icon added */}
//               Back
//             </button>
//           </div>
//     <div className="min-h-screen flex flex-col md:flex-row">
//       {/* Sidebar */}
//       <div className="md:w-56">
//         <DashSidebar />
//       </div>
//       <div className="flex-1 min-h-screen mt-20 px-4">
//         <div className="flex p-4 max-w-3xl mx-auto flex-col text-center">
//           <div className="flex-1">
//             <Link to="/" className="font-bold dark:text-white text-4xl">
//               <span style={{ color: '#9D8189' }}><b>HELP</b></span>
//             </Link>
//           </div>
//         </div>

//         <div className="flex p-6 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-7"
//           style={{ backgroundColor: '#FFCAD4', marginTop: '30px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}>
          
//           {/* Form */}
//           <div className="flex-1">
//             <form className="flex flex-col gap-4 p-6 border border-gray-300 rounded-lg bg-white shadow-lg"
//               onSubmit={handleSubmit}>
              
//               {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}

//               <div>
//                 <Label value="Your email" />
//                 <TextInput
//                   type="email"
//                   placeholder="name@company.com"
//                   id="email"
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
//                 />
//               </div>

//               <div>
//                 <Label value="Your message" />
//                 <TextInput
//                   type="text"
//                   placeholder="Type your question or issue"
//                   id="message"
//                   onChange={handleChange}
//                   className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
//                 />
//               </div>

//               <Button
//                 className="text-[#3D3A4B] hover:bg-[#FFCAD4] font-bold py-2 px-4 border-b-2 border-[#D8E2DC] hover:text-white transition duration-300"
//                 style={{ backgroundColor: '#F4ACB7' }}
//                 type="submit"
//                 disabled={loading}>
//                 {loading ? (
//                   <>
//                     <Spinner size="sm" />
//                     <span className="pl-3">Loading...</span>
//                   </>
//                 ) : ("Send Help Request")}
//               </Button>

//               <div className="flex gap-2 text-sm mt-5">
//                 <span>Need to go back?</span>
//                 <Link to="/dashboard" className="text-blue-500">Go Back</Link>
//               </div>

//             </form>

//             {errorMessage && (
//               <Alert className="mt-3" color="failure">
//                 {errorMessage}
//               </Alert>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Help;
import { IoIosArrowBack } from 'react-icons/io';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Label, TextInput, Spinner, Alert } from 'flowbite-react';
import { useDispatch, useSelector } from "react-redux";
import { sendHelpRequestStart, sendHelpRequestSuccess, sendHelpRequestFailure } from "../redux/help/helpSlice.js";
import DashSidebar from '../components/DashSidebar';

const Help = () => {
  const [formData, setFormData] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error: errorMessage } = useSelector((state) => state.help);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.message) {
      return dispatch(sendHelpRequestFailure("Please fill all fields"));
    }

    try {
      dispatch(sendHelpRequestStart());

      // Update the URL to match the backend server's URL (port 3000)
      const res = await fetch("http://localhost:3000/api/send-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success === false) {
        dispatch(sendHelpRequestFailure(data.message));
      }

      if (res.ok) {
        dispatch(sendHelpRequestSuccess(data));
        alert("Help request sent successfully!");
      }
    } catch (error) {
      dispatch(sendHelpRequestFailure(error.message));
    }
  };

  const handleBack = () => {
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="md:w-56">
        <DashSidebar />
      </div>
      <div className="flex-1 min-h-screen mt-20 px-4">
        {/* <div className="mb-4">
          <button
            onClick={handleBack}
            className="flex items-center text-[#3D3A4B] text-lg font-bold"
          >
            <IoIosArrowBack className="mr-2" /> {/* Icon added */}
            {/* Back
          </button>
        </div> */} 

        <div className="flex p-4 max-w-3xl mx-auto flex-col text-center">
          <div className="flex-1">
            <Link to="/" className="font-bold dark:text-white text-4xl">
              <span style={{ color: '#9D8189' }}><b>HELP</b></span>
            </Link>
          </div>
        </div>

        <div className="flex p-6 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-7"
          style={{ backgroundColor: '#FFCAD4', marginTop: '30px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}>

          {/* Form */}
          <div className="flex-1">
            <form className="flex flex-col gap-4 p-6 border border-gray-300 rounded-lg bg-white shadow-lg"
              onSubmit={handleSubmit}>
              
              {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}

              <div>
                <Label value="Your email" />
                <TextInput
                  type="email"
                  placeholder="name@company.com"
                  id="email"
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
                />
              </div>

              <div>
                <Label value="Your message" />
                <TextInput
                  type="text"
                  placeholder="Type your question or issue"
                  id="message"
                  onChange={handleChange}
                  className="border border-gray-300 rounded-lg focus:ring focus:ring-pink-500 transition duration-200"
                />
              </div>

              <Button
                className="text-[#3D3A4B] hover:bg-[#FFCAD4] font-bold py-2 px-4 border-b-2 border-[#D8E2DC] hover:text-white transition duration-300"
                style={{ backgroundColor: '#F4ACB7' }}
                type="submit"
                disabled={loading}>
                {loading ? (
                  <>
                    <Spinner size="sm" />
                    <span className="pl-3">Loading...</span>
                  </>
                ) : ("Send Help Request")}
              </Button>

            </form>

            {errorMessage && (
              <Alert className="mt-3" color="failure">
                {errorMessage}
              </Alert>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Help;
