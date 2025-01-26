import { Button } from "flowbite-react";
import React from "react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { useDispatch } from 'react-redux';
import { logInSuccess, logInFailure, logInStart } from '../redux/user/userSlice'; // Adjust the import path
import axios from 'axios';

const OAuth = () => {
  const handleGoogleClick = () => {
    // Redirect to the backend's Google OAuth endpoint
    window.location.href = "http://localhost:3000/api/auth/google";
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
