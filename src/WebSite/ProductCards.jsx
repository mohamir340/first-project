import React, { useState } from 'react';

const ProductCards = () => {
  const [hoveredProducts, setHoveredProducts] = useState({});

  const products = [
    {
      id: 1,
      name: "Breed Dry Dog Food",
      currentPrice: 100,
      originalPrice: 120,
      rating: 39,
      discount: 20,
      isNew: true,
      src: "/src/WebSite/PIcture/dog.png"
    },
    {
      id: 2,
      name: "Kids Electric Car",
      currentPrice: 960,
      originalPrice: 1200,
      rating: 68,
      discount: 20,
      src: "/src/WebSite/PIcture/Car.png"
    },
    {
      id: 3,
      name: "CANON EOS DSLR Camera",
      currentPrice: 360,
      originalPrice: 400,
      rating: 96,
      discount: 10,
      isNew: true,
      src: "/src/WebSite/PIcture/laptop.png"
    },
    {
      id: 4,
      name: "Jr. Zoom Soccer Cleats",
      currentPrice: 1160,
      originalPrice: 1450,
      rating: 35,
      discount: 20,
      src: "/src/WebSite/PIcture/bag.png"
    },
    {
      id: 5,
      name: "ASUS FHD Gaming Laptop",
      currentPrice: 700,
      originalPrice: 800,
      rating: 325,
      discount: 13,
      src: "/src/WebSite/PIcture/laptop.png"
    },
    {
      id: 6,
      name: "GPI Shooter USB Gamepad",
      currentPrice: 660,
      originalPrice: 800,
      rating: 58,
      discount: 18,
      src: "/src/WebSite/PIcture/Shoes.png"
    },
    {
      id: 7,
      name: "Curology Product Set",
      currentPrice: 500,
      originalPrice: 600,
      rating: 145,
      discount: 17,
      src: "/src/assets/remote.png"
    },
    {
      id: 8,
      name: "Quilted Satin Jacket",
      currentPrice: 660,
      originalPrice: 800,
      rating: 55,
      discount: 18,
      src: "/src/assets/dress.png"
    }
  ];

  const handleMouseEnter = (productId) => {
    setHoveredProducts(prev => ({ ...prev, [productId]: true }));
  };

  const handleMouseLeave = (productId) => {
    setHoveredProducts(prev => ({ ...prev, [productId]: false }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-6">Product Cards</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md p-4 text-center border border-gray-100 transition duration-200"
            onMouseEnter={() => handleMouseEnter(product.id)}
            onMouseLeave={() => handleMouseLeave(product.id)}
          >
            <div className="relative h-40 bg-gray-100 flex items-center justify-center mb-3 overflow-hidden">
              {product.isNew && (
                <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                  New
                </span>
              )}
              <img
                src={product.src}
                alt={product.name}
                className="h-full object-cover"
              />
              <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                -{product.discount}%
              </span>
            </div>

            <h3 className="font-medium text-gray-900 mb-2">{product.name}</h3>

            <div className="flex justify-center items-center mb-2">
              <span className="text-lg font-bold text-red-500">${product.currentPrice}</span>
              <span className="text-sm text-gray-500 line-through ml-2">${product.originalPrice}</span>
            </div>

            <div className="flex justify-center items-center mb-3">
              <div className="flex text-yellow-400">
                ★★★★★
              </div>
              <span className="text-xs text-gray-500 ml-1">({product.rating})</span>
            </div>

            <button
              className={`w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded transition-all duration-200 ${
                hoveredProducts[product.id] ? 'opacity-100' : 'opacity-0'
              }`}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCards;
