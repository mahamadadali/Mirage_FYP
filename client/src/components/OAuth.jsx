import { Button } from "flowbite-react";
import React from "react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { useDispatch } from 'react-redux';
import { logInSuccess } from '../redux/user/userSlice'; // Adjust the import path
import axios from 'axios';


React.useEffect(() => {
  // When the user comes back to the frontend after Google OAuth, check for the 'code' in the URL
  const urlParams = new URLSearchParams(window.location.search);
  const googleAuthCode = urlParams.get('code');

  if (googleAuthCode) {
    handleGoogleLogin(googleAuthCode);
  }
}, []);

const handleGoogleLogin = async () => {
  try {
    // Assuming you've already redirected the user to Google OAuth and gotten the token
    const response = await axios.get('http://localhost:3000/api/auth/google/callback', {
      params: {
        code: googleAuthCode, // The authorization code received from Google
      },
    });

    // Assuming you get user data and token in response
    const { user, token } = response.data;

    // Dispatch the logInSuccess action with the user data
    dispatch(logInSuccess(user));

    // Optionally, store the token in localStorage or sessionStorage
    localStorage.setItem('access_token', token);

    // Redirect to dashboard
    window.location.href = '/dashboard';
  } catch (error) {
    console.error("An error occurred during Google login:", error);
  }
};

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
