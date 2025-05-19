// import React from 'react';

// const FlashSales = () => {
//   const products = [
//     {
//       id: 1,
//       name: "HAMT HV-692 Gørnepad",
//       currentPrice: "$120",
//       originalPrice: "$160",
//       rating: "★★★★★ (88)",
//       image: "/src/assets/remote.png" // Replace with actual image path
//     },
//     {
//       id: 2,
//       name: "AK-900 Wired Keyboard",
//       currentPrice: "$96",
//       originalPrice: "$160",
//       rating: "★★★★★ (75)",
//       image: "/src/assets/Keyboard.png" // Replace with actual image path
//     },
//     {
//       id: 3,
//       name: "IPS LCD Gaming Monitor",
//       currentPrice: "$370",
//       originalPrice: "$400",
//       rating: "★★★★★ (99)",
//       image: "/src/assets/desktop.png" // Replace with actual image path
//     },
//     {
//       id: 4,
//       name: "S-Series Comfort Chair",
//       currentPrice: "$375",
//       originalPrice: "$400",
//       rating: "★★★★★ (99)",
//       image: "/src/assets/chair.png" // Replace with actual image path
//     }
//   ];

//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//       <div className="mb-6">
//         <p className="text-gray-600 text-lg">Today's</p>
//         <h2 className="text-3xl font-bold text-gray-800">Flash Sales</h2>
//       </div>

//       {/* Timer */}
//       <div className="flex items-center gap-4 mb-10">
//         <div className="flex flex-col items-center bg-gray-100 px-4 py-2 rounded-md">
//           <span className="text-2xl font-bold">03</span>
//           <span className="text-xs text-gray-600">Days</span>
//         </div>
//         <span className="text-2xl font-bold text-red-500">:</span>
//         <div className="flex flex-col items-center bg-gray-100 px-4 py-2 rounded-md">
//           <span className="text-2xl font-bold">23</span>
//           <span className="text-xs text-gray-600">Hours</span>
//         </div>
//         <span className="text-2xl font-bold text-red-500">:</span>
//         <div className="flex flex-col items-center bg-gray-100 px-4 py-2 rounded-md">
//           <span className="text-2xl font-bold">19</span>
//           <span className="text-xs text-gray-600">Minutes</span>
//         </div>
//         <span className="text-2xl font-bold text-red-500">:</span>
//         <div className="flex flex-col items-center bg-gray-100 px-4 py-2 rounded-md">
//           <span className="text-2xl font-bold">56</span>
//           <span className="text-xs text-gray-600">Seconds</span>
//         </div>
//       </div>

//       {/* Products Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
//         {products.map((product) => (
//           <div key={product.id} className="bg-white rounded-lg shadow-md p-4 text-center">
//             <img 
//               src={product.image} 
//               alt={product.name} 
//               className="w-full h-40 object-contain mb-3"
//             />
//             <h3 className="text-lg font-medium mb-2">{product.name}</h3>
//             <div className="flex justify-center items-center mb-2">
//               <span className="text-lg font-bold text-red-500">{product.currentPrice}</span>
//               <span className="text-sm text-gray-500 line-through ml-2">{product.originalPrice}</span>
//             </div>
//             <div className="text-yellow-400 mb-3">{product.rating}</div>
//             <button className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition duration-200">
//               Add To Cart
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* View All Button */}
//       <div className="text-center">
//         <button className="bg-white text-red-500 border border-red-500 hover:bg-red-50 px-6 py-2 rounded-md font-medium transition duration-200">
//           View All Products
//         </button>
//       </div>
//     </div>
//   );
// };

// export default FlashSales;






import React, { useState } from 'react';

const Flash = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "HAMT HV-692 Gørnepad",
      currentPrice: "$120",
      originalPrice: "$160",
      rating: "★★★★★ (88)",
      image: "/src/assets/dress.png"
    },
    {
      id: 2,
      name: "AK-900 Wired Keyboard",
      currentPrice: "$96",
      originalPrice: "$160",
      rating: "★★★★★ (75)",
      image: "/src/WebSite/PIcture/bag.png"
    },
    {
      id: 3,
      name: "IPS LCD Gaming Monitor",
      currentPrice: "$370",
      originalPrice: "$400",
      rating: "★★★★★ (99)",
      image: "/src/WebSite/PIcture/camr.png"
    },
    {
      id: 4,
      name: "S-Series Comfort Chair",
      currentPrice: "$375",
      originalPrice: "$400",
      rating: "★★★★★ (99)",
      image: "/src/WebSite/PIcture/box.png"
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 py-6">
      <div className="mb-4">
        <p className="text-gray-600 text-md">Today's</p>
        <h2 className="text-2xl font-bold text-gray-800">Flash Sales</h2>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded-md">
          <span className="text-xl font-bold">03</span>
          <span className="text-xs text-gray-600">Days</span>
        </div>
        <span className="text-xl font-bold text-red-500">:</span>
        <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded-md">
          <span className="text-xl font-bold">23</span>
          <span className="text-xs text-gray-600">Hours</span>
        </div>
        <span className="text-xl font-bold text-red-500">:</span>
        <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded-md">
          <span className="text-xl font-bold">19</span>
          <span className="text-xs text-gray-600">Minutes</span>
        </div>
        <span className="text-xl font-bold text-red-500">:</span>
        <div className="flex flex-col items-center bg-gray-100 px-3 py-1 rounded-md">
          <span className="text-xl font-bold">56</span>
          <span className="text-xs text-gray-600">Seconds</span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="bg-white rounded-lg shadow-sm p-3 text-center relative group"
            onMouseEnter={() => setHoveredProduct(product.id)}
            onMouseLeave={() => setHoveredProduct(null)}
          >
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-32 object-contain mb-2"
            />
            <h3 className="text-md font-medium mb-1">{product.name}</h3>
            <div className="flex justify-center items-center mb-1">
              <span className="text-md font-bold text-red-500">{product.currentPrice}</span>
              <span className="text-xs text-gray-500 line-through ml-1">{product.originalPrice}</span>
            </div>
            <div className="text-yellow-400 mb-2">{product.rating}</div>
            
            {/* Add to Cart Button - Only shows on hover */}
            <div className={`absolute bottom-3 left-3 right-3 transition-all duration-300 ${hoveredProduct === product.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
              <button className="w-full bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded text-sm transition duration-200">
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center">
        <button className="bg-white text-red-500 border border-red-500 hover:bg-red-50 px-5 py-1 rounded-md font-medium text-sm transition duration-200">
          View All Products
        </button>
      </div>
    </div>
  );
};

export default Flash;