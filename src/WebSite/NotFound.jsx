import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate('/');
  };

  return (
    <div className="h-screen bg-gray-200 flex items-center justify-center flex-col">
      <h1 className="text-5xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-xl text-gray-700 mb-6 text-center px-4">
        Oops! The page you're looking for doesn't exist.
      </p>

      <button 
        onClick={goHome} 
        className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded"
      >
        Go Back Home
      </button>
    </div>
  );
};

export default NotFound;
