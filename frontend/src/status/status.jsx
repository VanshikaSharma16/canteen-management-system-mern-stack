import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";
import OrderFlowBar from "../components/OrderFlowBar";
import OrderSummary from "../components/order/OrderSummary";
import { useAppContext } from "../context/AppContext";

const Status = () => {
  const { order, totals, completeOrder, resetOrder } = useAppContext();
  const navigate = useNavigate();

  const handleComplete = () => {
    completeOrder();
  };

  const handleNewOrder = () => {
    resetOrder();
    navigate("/menu");
  };

  const renderStatusText = () => {
    if (!order.items.length) {
      return "Start building your meal from the menu.";
    }

    if (order.fulfilled) {
      return "Order ready! Enjoy your meal.";
    }

    switch (order.stage) {
      case "STATUS":
        return "Payment received. Your food is being prepared!";
      case "PAYMENT":
        return "Order placed. Please complete the payment.";
      case "ORDER":
        return "Review your cart and confirm.";
      default:
        return "Browse the menu to continue.";
    }
  };

  return (
    <div className="bg-midnight min-h-screen text-white flex flex-col">
      <Header />
      <main className="flex-1 px-6 py-10 max-w-3xl mx-auto w-full">
        <OrderFlowBar />
        <h1 className="text-3xl font-display font-semibold mb-6">
          Order Status
        </h1>
        <div className="bg-card-light/70 border border-white/5 rounded-3xl p-6 space-y-5 shadow-glow">
          <p className="text-lg">{renderStatusText()}</p>

          {order.items.length > 0 && (
            <OrderSummary items={order.items} totals={totals} />
          )}

          <div className="flex flex-col gap-4 pt-4">
            {order.stage === "STATUS" && !order.fulfilled && (
              <button
                onClick={handleComplete}
                className="bg-gradient-to-r from-primary-dark to-primary py-3 rounded-full text-black font-semibold shadow-button-glow hover:-translate-y-0.5 transition"
              >
                Mark as Served
              </button>
            )}
            {order.fulfilled && (
              <button
                onClick={handleNewOrder}
                className="bg-white/5 hover:bg-white/10 py-3 rounded-full font-semibold border border-white/10 transition"
              >
                Start New Order
              </button>
            )}
            {!order.items.length && (
              <button
                onClick={() => navigate("/menu")}
                className="bg-gradient-to-r from-primary-dark to-primary py-3 rounded-full text-black font-semibold shadow-button-glow hover:-translate-y-0.5 transition"
              >
                Go to Menu
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Status;

