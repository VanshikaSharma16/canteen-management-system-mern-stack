import { useCallback, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import OrderFlowBar from "../components/OrderFlowBar";
import OrderSummary from "../components/order/OrderSummary";
import StatusBadge from "../components/order/StatusBadge";
import StatusTimeline from "../components/order/StatusTimeline";
import Page from "../components/Page";
import { useAppContext } from "../context/appContext";
import { usePolling } from "../hooks/usePolling";
import { PAYMENT_LABEL, STATUS_TEXT, formatDateTime, isActive } from "../lib/orders";
import { btnGhost, btnPrimary, card } from "../lib/ui";

const OrderStatus = () => {
  const { id } = useParams();
  const location = useLocation();
  const { request, isStaff } = useAppContext();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");
  const [cancelling, setCancelling] = useState(false);

  const load = useCallback(async () => {
    try {
      const data = await request(`/orders/${id}`);
      setOrder(data.order);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [id, request]);

  // Check for updates from the kitchen every 5 seconds until the order is finished.
  usePolling(load, 5000, !order || isActive(order.status));

  const cancel = async () => {
    setCancelling(true);
    try {
      const data = await request(`/orders/${id}/cancel`, { method: "POST" });
      setOrder(data.order);
    } catch (err) {
      setError(err.message);
    } finally {
      setCancelling(false);
    }
  };

  if (!order) {
    return (
      <Page width="max-w-3xl">
        <p className="text-white/60 py-16 text-center" role={error ? "alert" : "status"}>
          {error || "Loading your order…"}
        </p>
        {error && (
          <div className="text-center">
            <Link to="/orders" className={btnGhost}>
              See all my orders
            </Link>
          </div>
        )}
      </Page>
    );
  }

  return (
    <Page width="max-w-3xl">
      {!isStaff && <OrderFlowBar step="Status" />}
      {location.state?.justPlaced && order.status === "placed" && (
        <p className="mb-6 rounded-2xl bg-emerald-400/10 border border-emerald-400/30 text-emerald-200 px-5 py-3" role="status">
          🎉 Order placed! We'll update this page as the kitchen works on it.
        </p>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-3xl font-display font-semibold">Order #{order.number}</h1>
        <StatusBadge status={order.status} />
      </div>

      <div className={`${card} p-6 space-y-6`}>
        <p className="text-lg" aria-live="polite">
          {STATUS_TEXT[order.status]}
        </p>
        {order.status !== "cancelled" && <StatusTimeline order={order} />}
        <p className="text-sm text-white/50">
          Placed {formatDateTime(order.createdAt)} · Paid by {PAYMENT_LABEL[order.payment.method]}
          {order.payment.reference && ` (ref ${order.payment.reference})`}
          {isActive(order.status) && " · Updates automatically"}
        </p>
      </div>

      <h2 className="text-xl font-semibold mt-8 mb-4">Items</h2>
      <OrderSummary items={order.items} totals={{ subtotal: order.subtotal, tax: order.tax, total: order.total }} />

      {error && (
        <p className="mt-4 text-sm text-red-300" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between mt-8">
        {isStaff ? (
          <Link to="/staff" className={btnGhost}>
            Back to kitchen
          </Link>
        ) : (
          <>
            <Link to="/orders" className={btnGhost}>
              My orders
            </Link>
            {order.status === "placed" ? (
              <button type="button" onClick={cancel} disabled={cancelling} className={`${btnGhost} hover:border-red-400 hover:text-red-300`}>
                {cancelling ? "Cancelling…" : "Cancel order"}
              </button>
            ) : (
              <Link to="/menu" className={btnPrimary}>
                Order something else
              </Link>
            )}
          </>
        )}
      </div>
    </Page>
  );
};

export default OrderStatus;
