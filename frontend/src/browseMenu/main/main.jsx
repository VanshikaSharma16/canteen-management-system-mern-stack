import React, { useEffect } from "react";
import Header from "../../components/header/header";
import Footer from "../../components/footer/footer";
import { useNavigate } from "react-router-dom";
import { menuItems } from "../../data/menuItems";
import { useAppContext } from "../../context/AppContext";
import OrderFlowBar from "../../components/OrderFlowBar";

const BrowseMenu = () => {
  const { addItem, setStage } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    setStage("MENU");
  }, [setStage]);

  const handleAdd = (item) => {
    addItem(item);
    navigate("/order");
  };

  return (
    <div className="bg-midnight min-h-screen text-white">
      <Header />

      <div className="p-6 sm:p-10">
        <OrderFlowBar />
        <div className="text-center mb-8 space-y-2">
          <p className="text-xs uppercase tracking-[0.4em] text-accent">
            pick your mood
          </p>
          <h1 className="text-3xl font-display font-semibold">
            Browse Mayuri Menu 🍽️
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto text-sm">
            Tap into categories you crave—each card highlights chef favorites,
            pricing, and a one-tap add-to-order action.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-card-light/80 backdrop-blur-xl border border-white/5 shadow-glow overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-button-glow"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-56 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute top-4 left-4 text-xs uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full">
                  Bestseller
                </span>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold">{item.name}</p>
                  <span className="text-primary font-bold">
                    ₹{item.price.toFixed(0)}
                  </span>
                </div>
                <p className="text-sm text-white/60">{item.description}</p>
                <button
                  onClick={() => handleAdd(item)}
                  className="w-full py-3 rounded-full bg-gradient-to-r from-primary-dark to-primary text-black font-semibold shadow-button-glow hover:-translate-y-0.5 transition"
                >
                  Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BrowseMenu;
