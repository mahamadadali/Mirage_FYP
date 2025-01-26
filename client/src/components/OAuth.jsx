// import { Button } from "flowbite-react";
// import React from "react";
// import { AiFillGoogleCircle } from "react-icons/ai";

// const OAuth = () => {
//   // const handleGoogleClick = () => {
//   //   window.location.href = "http://localhost:3000/login/federated/google";
//   // };
//   const handleGoogleClick = async () => {
//     try {
//       const res = await fetch("/api/auth/google", {
//         method: "POST",
//       });
  
//       const data = await res.json();
  
//       if (data.success) {
//         // Assuming successful login via Google
//         navigate("/dashboard");
//       } else {
//         setErrorMessage(data.message);  // If there's an error, show message
//       }
//     } catch (error) {
//       setErrorMessage("An error occurred. Please try again.");
//     }
//   };
  

//   return (
//     <Button
//       type="button"
//       gradientDuoTone="pinkToOrange"
//       outline
//       onClick={handleGoogleClick}
//       className="flex items-center text-black"
//     >
//       <AiFillGoogleCircle className="w-5 h-5 mr-3" />
//       Continue with Google
//     </Button>
//   );
// };

// export default OAuth;
import { Button } from "flowbite-react";
import React from "react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom"; 

const OAuth = () => {
  const handleGoogleClick = () => {
    // Redirect to the backend's Google OAuth endpoint
    window.location.href = "/api/auth/google";
  };

  return (
    <Button
      type="button"
      gradientDuoTone="pinkToOrange"
      outline
      onClick={handleGoogleClick}
      className="flex items-center text-black"
    >
      <AiFillGoogleCircle className="w-5 h-5 mr-3" />
      Continue with Google
    </Button>
  );
};

export default OAuth;
