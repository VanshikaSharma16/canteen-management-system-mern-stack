import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiShoppingCart, FiX } from "react-icons/fi";
import { useAppContext } from "../../context/appContext";

const linkClass = ({ isActive }) =>
  `font-medium transition duration-200 hover:text-primary ${isActive ? "text-primary" : ""}`;

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, isStaff, user, logout, cartCount } = useAppContext();
  const close = () => setIsOpen(false);

  const handleLogout = () => {
    logout();
    close();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-midnight/80 backdrop-blur-xl border-b border-white/5">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <Link to="/" onClick={close} className="text-3xl font-display font-semibold tracking-tight flex items-center gap-2">
          <span className="bg-gradient-to-r from-primary via-accent to-white bg-clip-text text-transparent">
            Mayuri
          </span>
          <span className="text-white/60 text-base uppercase tracking-[0.35em]">Eats</span>
        </Link>

        <div className="flex items-center gap-5 md:hidden">
          {!isStaff && (
            <Link to="/cart" aria-label={`Cart, ${cartCount} items`} className="relative">
              <FiShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-primary text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          )}
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX size={30} /> : <FiMenu size={30} />}
          </button>
        </div>

        <nav
          className={`absolute md:static top-full left-0 w-full md:w-auto bg-midnight-muted md:bg-transparent flex-col md:flex-row gap-4 md:gap-x-8 p-6 md:p-0 md:items-center shadow-lg md:shadow-none ${
            isOpen ? "flex" : "hidden md:flex"
          }`}
        >
          <NavLink to="/" end onClick={close} className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/menu" onClick={close} className={linkClass}>
            Menu
          </NavLink>
          {isStaff ? (
            <NavLink to="/staff" onClick={close} className={linkClass}>
              Kitchen
            </NavLink>
          ) : (
            isAuthenticated && (
              <NavLink to="/orders" onClick={close} className={linkClass}>
                My orders
              </NavLink>
            )
          )}

          {!isStaff && (
            <NavLink
              to="/cart"
              onClick={close}
              aria-label={`Cart, ${cartCount} items`}
              className="relative hidden md:flex items-center hover:text-primary transition duration-200"
            >
              <FiShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-primary text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </NavLink>
          )}

          {isAuthenticated ? (
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
              <span className="text-sm text-white/60">
                Hi, <span className="text-white font-semibold">{user.name.split(" ")[0]}</span>
                {isStaff && <span className="ml-2 text-xs uppercase tracking-wide text-accent">Staff</span>}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="self-start bg-gradient-to-r from-primary-dark to-primary px-5 py-2 rounded-full text-sm font-semibold text-black shadow-button-glow transition-transform hover:-translate-y-0.5"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" onClick={close} className={linkClass}>
              Login
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
