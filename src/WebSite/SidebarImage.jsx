import React, { useState } from 'react';
import { FiMenu, FiX, FiChevronDown, FiChevronRight } from 'react-icons/fi';

const SidebarImage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const categories = [
    { name: "Woman's Fashion", subcategories: ["Dresses", "Tops", "Accessories"] },
    { name: "Men's Fashion", subcategories: ["Shirts", "Pants", "Watches"] },
    { name: "Electronics", subcategories: ["Phones", "Laptops", "Accessories"] },
    { name: "Home & Lifestyle" },
    { name: "Medicine" },
    { name: "Sports & Outdoor" },
    { name: "Baby's & Toys" },
    { name: "Groceries & Pets" },
    { name: "Health & Beauty" },
  ];

  const toggleCategory = (categoryName) => {
    setExpandedCategory(prev => prev === categoryName ? null : categoryName);
  };

  return (
    <div className="relative flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className={`w-64 bg-white shadow-lg md:shadow-none z-50 overflow-y-auto`}>
        <div className="p-4">
          <h2 className="text-xl font-bold mb-4">Categories</h2>

          {/* Categories List */}
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.name}>
                <div
                  className={`flex justify-between items-center p-2 rounded hover:bg-gray-100 cursor-pointer ${
                    expandedCategory === category.name ? 'bg-gray-50' : ''
                  }`}
                  onClick={() => toggleCategory(category.name)}
                >
                  <span>{category.name}</span>
                  {category.subcategories && (
                    <span>
                      {expandedCategory === category.name ? (
                        <FiChevronDown />
                      ) : (
                        <FiChevronRight />
                      )}
                    </span>
                  )}
                </div>
                {category.subcategories && expandedCategory === category.name && (
                  <ul className="ml-4 mt-1 space-y-1">
                    {category.subcategories.map((subcat) => (
                      <li key={subcat} className="p-2 text-sm hover:bg-gray-50 rounded">
                        {subcat}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Image Sidebar Section */}
      <div className="flex-1 bg-blue-50 p-4 mx-2 mt-2 flex flex-col items-center justify-center rounded-lg shadow-md">
     
     

        {/* Image container */}
        <div className="w-full max-w-[680px] h-[300px] overflow-hidden relative mb-4 transition-all duration-300 hover:border-2 hover:border-blue-500 rounded-lg shadow-md">
          <img
            src="/src/assets/image1.png"
            alt="iPhone 14"
            className="w-full h-full object-cover rounded-md"
          />
        </div>

        {/* Button */}
        <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center">
          Shop Now <FiChevronRight className="ml-1" />
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none absolute top-4 left-4 z-50"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default SidebarImage;
