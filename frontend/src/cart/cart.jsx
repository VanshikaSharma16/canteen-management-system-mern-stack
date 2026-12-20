import { Link, useNavigate } from "react-router-dom";
import OrderFlowBar from "../components/OrderFlowBar";
import OrderSummary from "../components/order/OrderSummary";
import Page from "../components/Page";
import { useAppContext } from "../context/appContext";
import { btnGhost, btnPrimary, card } from "../lib/ui";

const Cart = () => {
  const { lines, totals, setQuantity, clearCart, isAuthenticated, menuState } = useAppContext();
  const navigate = useNavigate();
  const soldOut = lines.filter((l) => !l.available);

  const checkout = () => {
    if (isAuthenticated) navigate("/checkout");
    else navigate("/login", { state: { from: { pathname: "/checkout" }, reason: "checkout" } });
  };

  return (
    <Page>
      <OrderFlowBar step="Cart" />
      <div className="flex items-end justify-between mb-6">
        <h1 className="text-3xl font-display font-semibold">Your cart</h1>
        {lines.length > 0 && (
          <button type="button" onClick={clearCart} className="text-sm text-white/50 hover:text-red-300">
            Empty cart
          </button>
        )}
      </div>

      {menuState.status === "loading" ? (
        <p className="text-white/60">Loading…</p>
      ) : lines.length === 0 ? (
        <div className={`${card} p-10 text-center space-y-4`}>
          <p className="text-lg">Your cart is empty.</p>
          <Link to="/menu" className={btnPrimary}>
            Browse the menu
          </Link>
        </div>
      ) : (
        <>
          <OrderSummary items={lines} totals={totals} onChangeQty={(item, qty) => setQuantity(item.id, qty)} />
          {soldOut.length > 0 && (
            <p className="mt-4 text-sm text-red-300" role="alert">
              {soldOut.map((l) => l.name).join(", ")} {soldOut.length === 1 ? "is" : "are"} sold out right now.
              Please remove {soldOut.length === 1 ? "it" : "them"} to continue.
            </p>
          )}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-between mt-8">
            <Link to="/menu" className={btnGhost}>
              Add more items
            </Link>
            <button type="button" onClick={checkout} disabled={soldOut.length > 0} className={btnPrimary}>
              {isAuthenticated ? "Checkout" : "Log in to checkout"}
            </button>
          </div>
        </>
      )}
    </Page>
  );
};

export default Cart;
