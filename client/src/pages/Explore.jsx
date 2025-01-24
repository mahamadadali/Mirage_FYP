import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from 'react-icons/io'; 
import PoetryGenres from '../components/PoetryGenres';
import DashSidebar from '../components/DashSidebar';
import DashProfile from '../components/DashProfile';

const Explore = () => {
  const location = useLocation();
  const navigate = useNavigate(); // For navigation
  const [tab, setTab] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search]);

  // Function to handle back navigation
  const handleBack = () => {
    navigate(-1); // Navigates to the previous page
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="md:w-56">
        <DashSidebar />
      </div>

      {/* Content area */}
      <div className="flex-1 min-h-screen mt-20 px-4">
        {/* Back button */}
        <div className="mb-4">
          <button
            onClick={handleBack}
            className="flex items-center text-[#3D3A4B] text-s"
          >
            <IoIosArrowBack className="mr-2" />
            Back
          </button>
        </div>

        {/* Main content */}
        <div className="flex-1 flex justify-center items-center px-4 md:px-8">
          <div className="w-full max-w-4xl">
            {tab === 'profile' ? (
              <DashProfile />
            ) : (
              <div>
                <h1 className="font-semibold dark:text-white text-4xl text-center"
                style={{ color: '#9D8189' }}>Explore</h1>
              
                {/* PoetryGenres component */}
                <PoetryGenres />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
