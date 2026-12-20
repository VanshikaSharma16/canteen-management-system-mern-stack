const STEPS = ["Menu", "Cart", "Checkout", "Status"];

// Shows where the customer is: Menu → Cart → Checkout → Status.
const OrderFlowBar = ({ step }) => {
  const active = STEPS.indexOf(step);
  return (
    <ol className="bg-card-light/60 backdrop-blur-xl rounded-2xl px-4 py-4 mb-8 border border-white/5 shadow-glow flex flex-wrap items-center justify-center gap-3 md:gap-6 text-[11px] md:text-sm">
      {STEPS.map((label, i) => {
        const reached = i <= active;
        return (
          <li
            key={label}
            aria-current={i === active ? "step" : undefined}
            className={`flex items-center gap-2 ${reached ? "text-primary" : "text-white/40"}`}
          >
            <span
              className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-semibold ${
                reached ? "border-primary bg-primary/10" : "border-white/10"
              }`}
            >
              {i + 1}
            </span>
            <span className="uppercase tracking-wide">{label}</span>
            {i < STEPS.length - 1 && <span className="hidden md:inline text-white/20">→</span>}
          </li>
        );
      })}
    </ol>
  );
};

export default OrderFlowBar;
