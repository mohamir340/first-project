import React from 'react';

const FeaturedSection = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Section Title */}
      <h2 className="text-2xl font-bold mb-8">Featured</h2>
      
      {/* Main Grid Layout */}
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Left Column - PS5 (Big Box) */}
        <div className="md:w-1/2 bg-gray-100 rounded-xl p-6 relative">
          {/* New Arrival Badge */}
          <span className="absolute top-6 right-6 bg-red-500 text-white text-xs px-3 py-1 rounded-full">
            New Arrival
          </span>
          
          {/* Product Info */}
          <div className="h-full flex flex-col justify-between">
            <div>
              <p className="text-gray-600 text-lg">PlayStation.5</p>
              <h3 className="text-2xl font-bold mt-2 mb-4">
                Black and white version of the PS5 coming out on sale.
              </h3>
            </div>
            <button className="self-start bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
              Shop Now
            </button>
          </div>
        </div>
        
        {/* Right Column (Stacked) */}
        <div className="md:w-1/2 flex flex-col gap-6">
          
          {/* Top Right - Women's Collection */}
          <div className="bg-gray-100 rounded-xl p-6 h-1/2">
            <div className="h-full flex flex-col justify-between">
              <div>
                <p className="text-gray-600 text-lg">Women's Collections</p>
                <h3 className="text-xl font-bold mt-2 mb-4">
                  Featured women collections that give you another vibe.
                </h3>
              </div>
              <button className="self-start bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition">
                Shop Now
              </button>
            </div>
          </div>
          
          {/* Bottom Right - Two Small Boxes */}
          <div className="flex gap-6 h-1/2">
            {/* Speakers */}
            <div className="w-1/2 bg-gray-100 rounded-xl p-4">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <p className="text-gray-600 text-md">Speakers</p>
                  <h3 className="text-lg font-bold mt-2 mb-4">
                    Amazon wireless speakers
                  </h3>
                </div>
                <button className="self-start bg-black text-white px-4 py-1.5 rounded-lg text-sm hover:bg-gray-800 transition">
                  Shop Now
                </button>
              </div>
            </div>
            
            {/* Perfume */}
            <div className="w-1/2 bg-gray-100 rounded-xl p-4">
              <div className="h-full flex flex-col justify-between">
                <div>
                  <p className="text-gray-600 text-md">Perfume</p>
                  <h3 className="text-lg font-bold mt-2 mb-4">
                    GUOCH INTRIGE COLOURS
                  </h3>
                </div>
                <button className="self-start bg-black text-white px-4 py-1.5 rounded-lg text-sm hover:bg-gray-800 transition">
                  Shop Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedSection;