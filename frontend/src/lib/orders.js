export const STEPS = ["placed", "preparing", "ready", "collected"];

export const STATUS_LABEL = {
  placed: "Placed",
  preparing: "Preparing",
  ready: "Ready",
  collected: "Collected",
  cancelled: "Cancelled",
};

export const STATUS_TEXT = {
  placed: "Order received. The kitchen will start on it shortly.",
  preparing: "Your food is being prepared.",
  ready: "Your order is ready! Please collect it from the counter.",
  collected: "Collected. Enjoy your meal!",
  cancelled: "This order was cancelled.",
};

export const STATUS_STYLE = {
  placed: "bg-accent/15 text-accent border-accent/30",
  preparing: "bg-primary/15 text-primary border-primary/30",
  ready: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30",
  collected: "bg-white/10 text-white/70 border-white/15",
  cancelled: "bg-red-500/10 text-red-300 border-red-400/30",
};

export const PAYMENT_LABEL = { upi: "UPI", card: "Card", cash: "Cash at counter" };

export const isActive = (status) => ["placed", "preparing", "ready"].includes(status);

export function formatTime(iso) {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

export function formatDateTime(iso) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}
