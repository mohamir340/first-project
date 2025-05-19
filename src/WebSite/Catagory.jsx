import React from 'react';

const Catagory = () => {
  const categories = [
    { name: 'Phones', icon: '📱' },
    { name: 'Computers', icon: '💻' },
    { name: 'SmartWatch', icon: '⌚' },
    { name: 'Camera', icon: '📷' },
    { name: 'HeadPhones', icon: '🎧' },
    { name: 'Gaming', icon: '🎮' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Categories</h2>
      <p className="text-gray-600 mb-8">Browse By Category</p>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {categories.map((category, index) => (
          <div 
            key={index}
            className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center justify-center hover:shadow-lg transition-shadow duration-300 cursor-pointer"
          >
            <span className="text-3xl mb-2">{category.icon}</span>
            <h3 className="text-lg font-medium text-gray-800">{category.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Catagory;