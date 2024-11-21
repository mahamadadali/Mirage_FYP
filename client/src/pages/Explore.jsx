import React from 'react';
import PoetryGenres from '../components/PoetryGenres'; 
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DashSidebar from '../components/DashSidebar';
import DashProfile from '../components/DashProfile';

const Explore = () => {
  const location = useLocation();
  const [tab, setTab] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const tabFromUrl = urlParams.get('tab');

    if (tabFromUrl) {
      setTab(tabFromUrl);
    }
  }, [location.search]);

  console.log(tab);

  return (
    <div className="min-h-screen flex flex-col md:flex-row"> 
      <div className="md:w-56">
        {/* Sidebar */}
        <DashSidebar />
      </div>

      <div className="flex-1 flex justify-center items-center px-4 md:px-8"> {/* Centering the content */}
        <div className="w-full max-w-4xl">
          {tab === 'profile' ? <DashProfile /> : <div>
            <h1 className="text-center">Explore</h1>
            {/* PoetryGenres component */}
            <PoetryGenres />
          </div>}
        </div>
      </div>
    </div>
  );
}

export default Explore;
