import { Button } from "flowbite-react";
import React from "react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { useDispatch } from 'react-redux';
import { logInSuccess, logInFailure, logInStart } from '../redux/user/userSlice'; 
import axios from 'axios';
import { useEffect } from 'react';

const OAuthSignup = ({ setShowPreferencesModal, setFormData }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
     
        const response = await axios.get("http://localhost:3000/api/auth/user", { withCredentials: true });

        
        dispatch(logInSuccess(response.data));
        // Set formData with email (or any other needed field)
        if (setFormData && response.data?.email) {
          setFormData((prev) => ({ ...prev, email: response.data.email }));
        }

        // Open preferences modal
        if (setShowPreferencesModal) {
          setShowPreferencesModal(true);
        }
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };

    // Only run if redirected back from Google OAuth (URL contains `?code=...` or a token)
    if (window.location.search.includes("code") || document.cookie.includes("session")) {
    fetchUser();
  }}, [dispatch, setShowPreferencesModal, setFormData]);
  const handleGoogleClick = () => {
  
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

export default OAuthSignup;
