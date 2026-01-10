import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMenu, FiX, FiShoppingCart } from "react-icons/fi";
import { useAppContext } from "../../context/AppContext";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user, logout, order } = useAppContext();
  const totalItems = order.items.reduce((acc, item) => acc + item.qty, 0);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-midnight/80 backdrop-blur-xl border-b border-white/5">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-3xl font-display font-semibold tracking-tight flex items-center gap-2">
          <span className="bg-gradient-to-r from-primary via-accent to-white bg-clip-text text-transparent">
            Mayuri
          </span>
          <span className="text-white/60 text-base uppercase tracking-[0.35em]">
            Eats
          </span>
        </div>

        <div
          className="md:hidden cursor-pointer text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX size={30} /> : <FiMenu size={30} />}
        </div>

        <nav
          className={`absolute md:static top-16 left-0 w-full md:w-auto bg-midnight-muted md:bg-transparent flex flex-col md:flex-row gap-4 md:gap-x-8 p-6 md:p-0 transition-all duration-300 ease-in-out shadow-lg md:shadow-none ${
            isOpen ? "block" : "hidden md:flex"
          }`}
        >
          <Link
            to="/home"
            className="hover:text-primary transition duration-200 font-medium"
          >
            Home
          </Link>
          <Link
            to="/menu"
            className="hover:text-primary transition duration-200 font-medium"
          >
            Browse Menu
          </Link>

          <Link
            to="/order"
            className="hover:text-primary transition duration-200 font-medium"
          >
            Order
          </Link>

          <Link
            to="/status"
            className="hover:text-primary transition duration-200 font-medium"
          >
            Status
          </Link>

          <Link
            to="/cart"
            className="relative hover:text-primary transition duration-200 flex items-center gap-1"
          >
            <FiShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-primary text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
              <span className="text-sm text-white/60">
                Hi,{" "}
                <span className="text-white font-semibold">
                  {user?.email ? user.email.split("@")[0] : "Foodie"}
                </span>
              </span>
              <button
                onClick={handleLogout}
                className="bg-gradient-to-r from-primary-dark to-primary px-5 py-2 rounded-full text-sm font-semibold text-black shadow-button-glow transition-transform hover:-translate-y-0.5"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="hover:text-primary transition duration-200">
              Login
            </Link>
          )}

          {order.stage === "STATUS" && !order.fulfilled && (
            <span className="text-sm text-accent">
              Preparing your meal...
            </span>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
