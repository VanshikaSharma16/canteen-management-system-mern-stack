import { FiMinus, FiPlus } from "react-icons/fi";
import { MAX_QTY } from "../lib/cart";

const QtyStepper = ({ name, qty, onChange, size = "md" }) => {
  const box = size === "sm" ? "w-8 h-8" : "w-10 h-10";
  return (
    <div className="inline-flex items-center gap-3" role="group" aria-label={`Quantity of ${name}`}>
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        aria-label={`Remove one ${name}`}
        className={`${box} rounded-full border border-white/15 flex items-center justify-center hover:border-primary hover:text-primary transition`}
      >
        <FiMinus />
      </button>
      <span className="w-6 text-center font-semibold" aria-live="polite">
        {qty}
      </span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        disabled={qty >= MAX_QTY}
        aria-label={`Add one more ${name}`}
        className={`${box} rounded-full border border-white/15 flex items-center justify-center hover:border-primary hover:text-primary transition disabled:opacity-40`}
      >
        <FiPlus />
      </button>
    </div>
  );
};

export default QtyStepper;
