import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import OrderFlowBar from "../components/OrderFlowBar";
import OrderSummary from "../components/order/OrderSummary";
import Page from "../components/Page";
import { useAppContext } from "../context/appContext";
import { formatPrice } from "../lib/cart";
import { btnPrimary, card, input } from "../lib/ui";

const METHODS = [
  { id: "upi", label: "UPI", hint: "UPI transaction ID" },
  { id: "card", label: "Card", hint: "Last 4 digits of the card" },
  { id: "cash", label: "Cash at counter", hint: "" },
];

const Checkout = () => {
  const { lines, totals, placeOrder, menuState } = useAppContext();
  const navigate = useNavigate();
  const [method, setMethod] = useState("upi");
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (menuState.status === "ready" && lines.length === 0 && !busy) return <Navigate to="/cart" replace />;

  const needsRef = method !== "cash";
  const hint = METHODS.find((m) => m.id === method).hint;

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (needsRef && reference.trim().length < 4) {
      setError("Please enter the payment reference (at least 4 characters).");
      return;
    }
    setBusy(true);
    try {
      const order = await placeOrder({ method, reference: needsRef ? reference.trim() : "" });
      navigate(`/orders/${order.id}`, { replace: true, state: { justPlaced: true } });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <Page width="max-w-3xl">
      <OrderFlowBar step="Checkout" />
      <h1 className="text-3xl font-display font-semibold mb-6">Checkout</h1>
      <OrderSummary items={lines} totals={totals} />

      <form onSubmit={submit} className={`${card} p-6 md:p-8 space-y-5 mt-6`} noValidate>
        <fieldset>
          <legend className="text-sm text-white/60 mb-3 uppercase tracking-wide">Payment method</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {METHODS.map((m) => (
              <label
                key={m.id}
                className={`cursor-pointer rounded-2xl border px-4 py-3 text-center font-semibold transition ${
                  method === m.id ? "border-primary bg-primary/10 text-primary" : "border-white/10 hover:border-white/30"
                }`}
              >
                <input
                  type="radio"
                  name="method"
                  value={m.id}
                  checked={method === m.id}
                  onChange={() => setMethod(m.id)}
                  className="sr-only"
                />
                {m.label}
              </label>
            ))}
          </div>
        </fieldset>

        {needsRef ? (
          <div>
            <label htmlFor="reference" className="block text-sm text-white/60 mb-2 uppercase tracking-wide">
              {hint}
            </label>
            <input
              id="reference"
              value={reference}
              onChange={(e) => setReference(e.target.value)}
              maxLength={40}
              autoComplete="off"
              className={input}
              placeholder={method === "upi" ? "e.g. 412345678901" : "e.g. 4242"}
            />
          </div>
        ) : (
          <p className="text-sm text-white/60">Pay at the counter when you collect your order.</p>
        )}

        <p className="text-xs text-white/40">
          This is a demo: no real payment is taken. The reference is saved with the order for the kitchen.
        </p>

        {error && (
          <p className="text-sm text-red-300" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={busy || lines.length === 0} className={`${btnPrimary} w-full py-4`}>
          {busy ? "Placing order…" : `Place order · ${formatPrice(totals.total)}`}
        </button>
      </form>
    </Page>
  );
};

export default Checkout;
