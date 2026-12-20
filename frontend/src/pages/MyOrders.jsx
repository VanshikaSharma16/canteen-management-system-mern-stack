import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";
import StatusBadge from "../components/order/StatusBadge";
import Page from "../components/Page";
import { useAppContext } from "../context/appContext";
import { usePolling } from "../hooks/usePolling";
import { formatPrice } from "../lib/cart";
import { formatDateTime, isActive } from "../lib/orders";
import { btnPrimary, card } from "../lib/ui";

const MyOrders = () => {
  const { request } = useAppContext();
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await request("/orders/mine");
      setOrders(data.orders);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [request]);

  usePolling(load, 10000, !orders || orders.some((o) => isActive(o.status)));

  return (
    <Page width="max-w-3xl">
      <h1 className="text-3xl font-display font-semibold mb-6">My orders</h1>
      {error && (
        <p className="text-sm text-red-300 mb-4" role="alert">
          {error}
        </p>
      )}
      {!orders ? (
        !error && <p className="text-white/60">Loading…</p>
      ) : orders.length === 0 ? (
        <div className={`${card} p-10 text-center space-y-4`}>
          <p className="text-lg">You haven't ordered anything yet.</p>
          <Link to="/menu" className={btnPrimary}>
            Browse the menu
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li key={o.id}>
              <Link
                to={`/orders/${o.id}`}
                className={`${card} p-5 flex items-center gap-4 hover:border-primary/40 transition`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-semibold">Order #{o.number}</span>
                    <StatusBadge status={o.status} />
                  </div>
                  <p className="text-sm text-white/50 mt-1 truncate">
                    {o.items.map((i) => `${i.qty} × ${i.name}`).join(", ")}
                  </p>
                  <p className="text-xs text-white/40 mt-1">{formatDateTime(o.createdAt)}</p>
                </div>
                <span className="font-semibold">{formatPrice(o.total)}</span>
                <FiChevronRight className="text-white/40" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
};

export default MyOrders;
