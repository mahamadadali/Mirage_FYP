import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Label, TextInput, Spinner, Alert } from 'flowbite-react';
import { logInStart, logInSuccess, logInFailure } from "../redux/user/userSlice.js";
import { useDispatch, useSelector } from "react-redux";
import OAuth from '../components/OAuth.jsx';

const LogIn = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const { loading, error: errorMessage } = useSelector((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    // Clear error message on component mount
    dispatch(logInFailure(null));
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value.trim() });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return dispatch(logInFailure("Please fill all fields"));
    }

    try {
      dispatch(logInStart());
      
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success === false) {
        dispatch(logInFailure(data.message));
      } else if (res.ok) {
        dispatch(logInSuccess(data));
        navigate("/dashboard");
      }
    } catch (error) {
      dispatch(logInFailure(error.message));
    }
  };

  return (
    <div className="min-h-screen mt-20">
      <div className="flex p-4 max-w-3xl mx-auto flex-col text-center">
        <div className="flex-1">
          <Link to="/" className="font-semibold dark:text-white text-4xl">
            <span style={{ color: '#9D8189' }}>
              <b>LOGIN IN</b>
            </span>
          </Link>
        </div>
      </div>

      <div className="flex p-6 max-w-3xl mx-auto flex-col md:flex-row md:items-center gap-7"
        style={{ backgroundColor: '#FFCAD4', marginTop: '30px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}>
        
        {/* Left */}
        <div className="flex-1">
          <Link to="/" className="font-semibold dark:text-white text-4xl">
            <span className="px-2 py-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg text-white">
              MIRAGE
            </span>
          </Link>
          <p className="text-sm mt-5 text-[3D3A4B]">
            Log In to share your verses and discover inspiring poetry!
          </p>
        </div>

        {/* Right */}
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
              <Label value="Your password" />
              <TextInput
                type="password"
                placeholder="********"
                id="password"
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
              ) : ("Log In")}
            </Button>
            <OAuth />

            <div className="flex gap-2 text-sm mt-5">
              <span> Don't Have an Account?</span>
              <Link to="/sign-up" className="text-blue-500">
                Sign Up
              </Link>
            </div>
          </form>

          {errorMessage && (
            <Alert className="mt-3" color="failure">
              {errorMessage}
            </Alert>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogIn; 