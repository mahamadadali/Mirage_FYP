import { useState, useEffect } from 'react';
import { useSelector } from "react-redux";
import { useLocation } from 'react-router-dom';
import DashSidebar from '../components/DashSidebar';
import DocumentItem from '../components/DocumentItem';

const MyDocuments = () => {

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="md:w-56">
        <DashSidebar />
      </div>
    </div>
  );
};

export default MyDocuments;