import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../components/order/StatusBadge";
import Page from "../components/Page";
import { useAppContext } from "../context/appContext";
import { usePolling } from "../hooks/usePolling";
import { formatPrice } from "../lib/cart";
import { PAYMENT_LABEL, STATUS_LABEL, formatDateTime, formatTime } from "../lib/orders";
import { btnGhost, btnPrimary, card } from "../lib/ui";

const COLUMNS = ["placed", "preparing", "ready"];

const NEXT = {
  placed: { status: "preparing", label: "Start preparing" },
  preparing: { status: "ready", label: "Mark ready" },
  ready: { status: "collected", label: "Mark collected" },
};

function minutesAgo(iso) {
  const mins = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  return mins < 1 ? "just now" : `${mins} min ago`;
}

const OrderCard = ({ order, busy, onMove }) => {
  const next = NEXT[order.status];
  return (
    <article className="rounded-2xl bg-midnight-muted/80 border border-white/10 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Link to={`/orders/${order.id}`} className="font-semibold hover:text-primary">
          #{order.number}
        </Link>
        <span className="text-xs text-white/50" title={formatTime(order.createdAt)}>
          {minutesAgo(order.createdAt)}
        </span>
      </div>
      <p className="text-sm text-white/70">{order.customerName}</p>
      <ul className="text-sm space-y-1">
        {order.items.map((i) => (
          <li key={i.id} className="flex justify-between">
            <span>
              <span className="text-primary font-semibold">{i.qty}×</span> {i.name}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-xs text-white/40">
        {formatPrice(order.total)} · {PAYMENT_LABEL[order.payment.method]}
      </p>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={busy}
          onClick={() => onMove(order, next.status)}
          className={`${btnPrimary} flex-1 px-4 py-2 text-sm`}
        >
          {next.label}
        </button>
        {order.status === "placed" && (
          <button
            type="button"
            disabled={busy}
            onClick={() => onMove(order, "cancelled")}
            className={`${btnGhost} px-4 py-2 text-sm hover:text-red-300 hover:border-red-400`}
          >
            Cancel
          </button>
        )}
      </div>
    </article>
  );
};

const Staff = () => {
  const { request, menu, updateMenuItem } = useAppContext();
  const [tab, setTab] = useState("orders");
  const [orders, setOrders] = useState(null);
  const [recent, setRecent] = useState([]);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const [active, all] = await Promise.all([request("/orders"), request("/orders?scope=all")]);
      setOrders(active.orders);
      setRecent(all.orders.filter((o) => !COLUMNS.includes(o.status)).slice(0, 10));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }, [request]);

  // New orders appear on their own: check every 5 seconds.
  usePolling(load, 5000);

  const move = async (order, status) => {
    setBusyId(order.id);
    try {
      await request(`/orders/${order.id}/status`, { method: "PATCH", body: { status } });
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  const toggle = async (item) => {
    setBusyId(item.id);
    try {
      const data = await request(`/menu/${item.id}`, { method: "PATCH", body: { available: !item.available } });
      updateMenuItem(data.item);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <Page width="max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-accent">staff only</p>
          <h1 className="text-3xl font-display font-semibold">Kitchen dashboard</h1>
        </div>
        <div className="flex gap-2" role="tablist">
          {[
            ["orders", "Orders"],
            ["menu", "Menu stock"],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`px-4 py-2 rounded-full text-sm border transition ${
                tab === id ? "bg-primary text-black border-primary font-semibold" : "border-white/15 text-white/70"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-300 mb-4" role="alert">
          {error}
        </p>
      )}

      {tab === "orders" ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {COLUMNS.map((status) => {
              const list = (orders ?? []).filter((o) => o.status === status);
              return (
                <section key={status} className={`${card} p-4`} aria-label={STATUS_LABEL[status]}>
                  <h2 className="flex items-center justify-between font-semibold mb-4 px-1">
                    {STATUS_LABEL[status]}
                    <span className="text-sm text-white/50">{list.length}</span>
                  </h2>
                  <div className="space-y-3">
                    {list.map((o) => (
                      <OrderCard key={o.id} order={o} busy={busyId === o.id} onMove={move} />
                    ))}
                    {orders && list.length === 0 && (
                      <p className="text-sm text-white/40 text-center py-6">Nothing here</p>
                    )}
                    {!orders && <p className="text-sm text-white/40 text-center py-6">Loading…</p>}
                  </div>
                </section>
              );
            })}
          </div>

          {recent.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-semibold mb-4">Recently finished</h2>
              <ul className={`${card} divide-y divide-white/5`}>
                {recent.map((o) => (
                  <li key={o.id} className="flex flex-wrap items-center gap-4 px-5 py-3 text-sm">
                    <Link to={`/orders/${o.id}`} className="font-semibold hover:text-primary">
                      #{o.number}
                    </Link>
                    <span className="text-white/70">{o.customerName}</span>
                    <span className="text-white/40 flex-1">{formatDateTime(o.updatedAt)}</span>
                    <span>{formatPrice(o.total)}</span>
                    <StatusBadge status={o.status} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      ) : (
        <ul className={`${card} divide-y divide-white/5`}>
          {menu.map((item) => (
            <li key={item.id} className="flex items-center gap-4 px-5 py-3">
              <img src={item.image} alt="" className="w-12 h-12 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{item.name}</p>
                <p className="text-xs text-white/50">
                  {item.category} · {formatPrice(item.price)}
                </p>
              </div>
              <span className={`text-sm ${item.available ? "text-emerald-300" : "text-red-300"}`}>
                {item.available ? "In stock" : "Sold out"}
              </span>
              <button
                type="button"
                disabled={busyId === item.id}
                onClick={() => toggle(item)}
                className={`${btnGhost} px-4 py-2 text-sm`}
              >
                {item.available ? "Mark sold out" : "Back in stock"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
};

export default Staff;
