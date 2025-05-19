// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// function Header() {
//   const navigate = useNavigate();
//   const [searchQuery, setSearchQuery] = useState('');

//   const handleSearchChange = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   const handleSearchSubmit = (e) => {
//     e.preventDefault();
//     // Handle search submit logic here
//     console.log('Search for:', searchQuery);
//   };

//   return (
//     <div>
//       {/* Main Content */}
//       <div className="flex-1 flex flex-col">
//         {/* Navigation with Routing */}
//         <nav className="bg-white p-4 border-b border-gray-200">
//           <div className="flex items-center justify-between">
//             <h2
//               className="text-xl font-bold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
//               onClick={() => navigate('/')}
//             >
//               Exclusive
//             </h2>

//             <div className="hidden md:flex space-x-6">
//               <button
//                 onClick={() => navigate('/')}
//                 className="text-gray-700 relative group hover:text-blue-600 transition-colors duration-200"
//               >
//                 Home
//                 <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//               </button>
//               <button
//                 onClick={() => navigate('/contact')}
//                 className="text-gray-700 relative group hover:text-blue-600 transition-colors duration-200"
//               >
//                 Contact
//                 <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//               </button>
//               <button
//                 onClick={() => navigate('/about')}
//                 className="text-gray-700 relative group hover:text-blue-600 transition-colors duration-200"
//               >
//                 About
//                 <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//               </button>
//               <button
//                 onClick={() => navigate('/signup')}
//                 className="text-gray-700 relative group hover:text-blue-600 transition-colors duration-200"
//               >
//                 Sign Up
//                 <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
//               </button>
//             </div>

//             {/* Search Bar */}
//             <div className="relative w-64">
//               <form onSubmit={handleSearchSubmit}>
//                 <input
//                   type="text"
//                   value={searchQuery}
//                   onChange={handleSearchChange}
//                   placeholder="What are you looking for?"
//                   className="w-full py-1 px-3 pr-8 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
//                 />
//                 <button type="submit" className="absolute right-2 top-1.5">
//                   <svg
//                     className="h-4 w-4 text-gray-400"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
//                     />
//                   </svg>
//                 </button>
//               </form>
//             </div>
//           </div>
//         </nav>
//       </div>
//     </div>
//   );
// }

// export default Header;




import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Header() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearchChange = (e) => setSearchQuery(e.target.value);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    console.log('Search for:', searchQuery);
  };

  return (
    <div>
      <div className="flex-1 flex flex-col">
        <nav className="bg-white p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <h2
              className="text-xl font-bold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors"
              onClick={() => navigate('/')}
            >
              Exclusive
            </h2>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-6">
              {['/', '/contact', '/about', '/signup'].map((route, idx) => (
                <button
                  key={idx}
                  onClick={() => navigate(route)}
                  className="text-gray-700 relative group hover:text-blue-600 transition-colors duration-200"
                >
                  {['Home', 'Contact', 'About', 'Sign Up'][idx]}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden">
              <button onClick={() => setMenuOpen(!menuOpen)}>
                <svg
                  className="h-6 w-6 text-gray-700"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                  />
                </svg>
              </button>
            </div>

            {/* Search Bar */}
            <div className="hidden md:block relative w-64">
              <form onSubmit={handleSearchSubmit}>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="What are you looking for?"
                  className="w-full py-1 px-3 pr-8 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
                <button type="submit" className="absolute right-2 top-1.5">
                  <svg
                    className="h-4 w-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </form>
            </div>
          </div>

          {/* Mobile Menu */}
          {menuOpen && (
            <div className="md:hidden mt-4 space-y-2">
              {['/', '/contact', '/about', '/signup'].map((route, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    navigate(route);
                    setMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-700 px-4 py-2 hover:bg-gray-100"
                >
                  {['Home', 'Contact', 'About', 'Sign Up'][idx]}
                </button>
              ))}

              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="px-4 mt-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search..."
                  className="w-full py-1 px-3 border border-gray-300 rounded focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </form>
            </div>
          )}
        </nav>
      </div>
    </div>
  );
}

export default Header;
