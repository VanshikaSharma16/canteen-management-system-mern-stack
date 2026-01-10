import React from "react";
import { useAppContext } from "../context/AppContext";

const STEP_LABELS = {
  HOME: "Login & Home",
  MENU: "Browse Menu",
  ORDER: "Place Order",
  PAYMENT: "Payment",
  STATUS: "Status",
};

const OrderFlowBar = () => {
  const { ORDER_STEPS, order } = useAppContext();
  const activeIndex = Math.max(
    ORDER_STEPS.indexOf(order.stage),
    0
  );

  return (
    <div className="bg-card-light/60 backdrop-blur-xl rounded-2xl px-4 py-4 mb-6 border border-white/5 shadow-glow">
      <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] md:text-sm">
        {ORDER_STEPS.map((step, index) => {
          const reached = index <= activeIndex;
          return (
            <div
              key={step}
              className={`flex items-center gap-2 ${
                reached ? "text-primary" : "text-white/40"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-semibold ${
                  reached ? "border-primary bg-primary/10" : "border-white/10"
                }`}
              >
                {index + 1}
              </span>
              <span className="uppercase tracking-wide">
                {STEP_LABELS[step] || step}
              </span>
              {index < ORDER_STEPS.length - 1 && (
                <span className="hidden md:inline text-white/20">→</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderFlowBar;

