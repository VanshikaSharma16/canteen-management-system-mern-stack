import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";
import OrderFlowBar from "../components/OrderFlowBar";
import OrderSummary from "../components/order/OrderSummary";
import { useAppContext } from "../context/AppContext";

const Cart = () => {
  const { order, totals, updateQuantity } = useAppContext();
  const navigate = useNavigate();
  const hasItems = order.items.length > 0;

  return (
    <div className="bg-midnight min-h-screen text-white flex flex-col">
      <Header />
      <main className="flex-1 px-6 py-10 max-w-4xl mx-auto w-full">
        <OrderFlowBar />
        <h1 className="text-3xl font-display font-semibold mb-6">Your Cart</h1>

        <div className="mb-8">
          <OrderSummary
            items={order.items}
            totals={totals}
            editable
            emptyState="Your cart is empty. Browse the menu to add delicious food."
            onIncrement={(item) => updateQuantity(item.id, item.qty + 1)}
            onDecrement={(item) =>
              updateQuantity(item.id, Math.max(0, item.qty - 1))
            }
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-between mt-8">
          <button
            onClick={() => navigate("/menu")}
            className="bg-white/5 hover:bg-white/10 py-3 px-6 rounded-full font-semibold border border-white/10 transition"
          >
            Continue Browsing
          </button>
          {hasItems && (
            <button
              onClick={() => navigate("/order")}
              className="bg-gradient-to-r from-primary-dark to-primary text-black font-semibold px-6 py-3 rounded-full shadow-button-glow hover:-translate-y-0.5 transition"
            >
              Review Order
            </button>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Cart;