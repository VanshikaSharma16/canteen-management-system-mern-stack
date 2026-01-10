import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";
import OrderFlowBar from "../components/OrderFlowBar";
import OrderSummary from "../components/order/OrderSummary";
import { useAppContext } from "../context/AppContext";

const Payment = () => {
  const { totals, order, recordPayment, setStage } = useAppContext();
  const [form, setForm] = useState({
    method: "upi",
    reference: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (order.items.length) {
      setStage("PAYMENT");
    }
  }, [order.items.length, setStage]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!order.items.length) {
      navigate("/menu");
      return;
    }
    recordPayment({ ...form, paidAt: new Date().toISOString() });
    navigate("/status");
  };

  return (
    <div className="bg-midnight min-h-screen text-white flex flex-col">
      <Header />
      <main className="flex-1 px-6 py-10 max-w-3xl mx-auto w-full">
        <OrderFlowBar />
        <h1 className="text-3xl font-display font-semibold mb-6">
          Payment Details
        </h1>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <OrderSummary items={order.items} totals={totals} />
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-card-light/70 border border-white/5 rounded-3xl p-6 md:p-8 space-y-5 shadow-glow"
        >
          <div>
            <label className="block text-sm text-white/60 mb-2 uppercase tracking-wide">
              Payment Method
            </label>
            <select
              name="method"
              value={form.method}
              onChange={handleChange}
              className="w-full bg-midnight-muted border border-white/10 rounded-2xl px-4 py-3 focus:border-primary outline-none transition-colors"
            >
              <option value="upi">UPI</option>
              <option value="card">Credit/Debit Card</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>

          {form.method !== "cod" && (
            <div>
              <label className="block text-sm text-white/60 mb-2 uppercase tracking-wide">
                Reference / Transaction ID
              </label>
              <input
                name="reference"
                value={form.reference}
                onChange={handleChange}
                placeholder="Enter UPI Ref or last 4 digits"
                className="w-full bg-midnight-muted border border-white/10 rounded-2xl px-4 py-3 focus:border-primary outline-none"
                required
              />
            </div>
          )}

          <button className="w-full py-4 rounded-full bg-gradient-to-r from-primary-dark to-primary text-black font-semibold shadow-button-glow hover:-translate-y-0.5 transition">
            Confirm Payment
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Payment;

