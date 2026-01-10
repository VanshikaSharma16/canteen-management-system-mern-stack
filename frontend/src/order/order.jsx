import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";
import OrderFlowBar from "../components/OrderFlowBar";
import OrderSummary from "../components/order/OrderSummary";
import { useAppContext } from "../context/AppContext";

const Order = () => {
  const { order, updateQuantity, totals, placeOrder, setStage } = useAppContext();
  const navigate = useNavigate();
  const hasItems = order.items.length > 0;

  useEffect(() => {
    if (hasItems) {
      placeOrder();
    }
  }, [hasItems, placeOrder]);

  const handleProceed = () => {
    placeOrder();
    setStage("PAYMENT");
    navigate("/payment");
  };

  return (
    <div className="bg-midnight min-h-screen text-white flex flex-col">
      <Header />
      <main className="flex-1 px-6 py-10 max-w-4xl mx-auto w-full">
        <OrderFlowBar />
        <h1 className="text-3xl font-display font-semibold mb-6">
          Review & Confirm Order
        </h1>

        {!hasItems ? (
          <div className="bg-card-light/70 border border-white/5 rounded-3xl p-8 text-center space-y-4 shadow-glow">
            <p className="text-lg">Your cart is empty.</p>
            <button
              onClick={() => navigate("/menu")}
              className="bg-gradient-to-r from-primary-dark to-primary text-black font-semibold px-8 py-3 rounded-full shadow-button-glow hover:-translate-y-0.5 transition"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="mb-8">
              <OrderSummary
                items={order.items}
                totals={totals}
                editable
                emptyState="Add items from the menu to get started."
                onIncrement={(item) => updateQuantity(item.id, item.qty + 1)}
                onDecrement={(item) =>
                  updateQuantity(item.id, Math.max(0, item.qty - 1))
                }
              />
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
              <button
                onClick={() => navigate("/menu")}
                className="bg-white/5 hover:bg-white/10 py-3 px-6 rounded-full font-semibold transition-colors border border-white/10"
              >
                Add More Items
              </button>
              <button
                onClick={handleProceed}
                className="bg-gradient-to-r from-primary-dark to-primary text-black font-semibold px-6 py-3 rounded-full shadow-button-glow hover:-translate-y-0.5 transition"
              >
                Proceed to Payment
              </button>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Order;
