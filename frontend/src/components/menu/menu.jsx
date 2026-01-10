import React from "react";
import { useNavigate } from "react-router-dom";
import { menuItems } from "../../data/menuItems";
import { useAppContext } from "../../context/AppContext";

const Menu = () => {
  const { addItem } = useAppContext();
  const navigate = useNavigate();

  const handleAdd = (item) => {
    addItem(item);
    navigate("/order");
  };

  return (
    <div className="space-y-4">
      <p className="text-center text-accent uppercase tracking-[0.4em] text-xs">
        curated for cravings
      </p>
      <h2 className="text-center text-3xl font-display font-semibold">
        Order Mayuri&apos;s Favorite Bites 😋
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {menuItems.map((item) => (
          <li key={item.id} className="relative group">
            <div className="rounded-3xl overflow-hidden bg-card-light/80 backdrop-blur-xl border border-white/5 shadow-glow transition-all duration-300 hover:-translate-y-1 hover:shadow-button-glow">
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-48 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-5 space-y-3 text-center">
                <p className="text-xl font-semibold">{item.name}</p>
                <p className="text-sm text-white/60">{item.description}</p>
                <p className="text-primary text-lg font-semibold">
                  ₹{item.price.toFixed(0)}
                </p>
                <button
                  onClick={() => handleAdd(item)}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-primary-dark to-primary text-black font-semibold shadow-button-glow hover:-translate-y-0.5 transition"
                >
                  Add & Order
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Menu;
