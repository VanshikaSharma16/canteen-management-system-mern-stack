import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';

const menuData = {
  "tea-coffee": [
    { id: 1, name: "Masala Chai", price: 20 },
    { id: 2, name: "Cold Coffee", price: 40 },
    { id: 3, name: "Espresso", price: 50 }
  ],
  "mocktails": [
    { id: 1, name: "Virgin Mojito", price: 60 },
    { id: 2, name: "Blue Lagoon", price: 70 }
  ],
  // Add rest of the categories here...
};

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();

  const items = menuData[category] || [];

  return (
    <div className="bg-black text-white min-h-screen p-6 relative">
      {/* Cross Button */}
      <button onClick={() => navigate(-1)} className="absolute top-6 right-6 text-orange-500 hover:text-orange-700 text-2xl">
        <FaTimes />
      </button>

      <h1 className="text-3xl text-orange-500 font-bold mb-8 capitalize">
        {category.replace('-', ' ')} Menu
      </h1>

      {items.length > 0 ? (
        <div className="grid gap-6">
          {items.map((item) => (
            <div key={item.id} className="bg-gray-800 p-4 rounded-lg shadow flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold">{item.name}</h2>
                <p className="text-orange-400">₹{item.price}</p>
              </div>
              <button className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-lg">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p>No items found in this category.</p>
      )}
    </div>
  );
};

export default CategoryPage;
