import { Link } from "react-router-dom";
import { FiArrowRight, FiShoppingCart } from "react-icons/fi";
import { useAppContext } from "../context/appContext";
import { formatPrice } from "../lib/cart";

// A bar pinned to the bottom of the screen while there is something in the cart.
const CartBar = () => {
  const { cartCount, totals, isStaff } = useAppContext();
  if (isStaff || cartCount === 0) return null;
  return (
    <div className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none">
      <Link
        to="/cart"
        className="pointer-events-auto mx-auto max-w-xl flex items-center justify-between gap-4 rounded-full bg-gradient-to-r from-primary-dark to-primary text-black font-semibold px-6 py-4 shadow-button-glow"
      >
        <span className="flex items-center gap-3">
          <FiShoppingCart size={20} />
          {cartCount} {cartCount === 1 ? "item" : "items"} · {formatPrice(totals.subtotal)}
        </span>
        <span className="flex items-center gap-2">
          View cart <FiArrowRight />
        </span>
      </Link>
    </div>
  );
};

export default CartBar;
