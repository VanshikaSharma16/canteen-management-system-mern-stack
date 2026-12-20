// The cart is a list of { id, qty }. Names and prices come from the menu,
// so they are always current. The server works out the real total again.

export const TAX_RATE = 0.05;
export const MAX_QTY = 20;

const clampQty = (qty) => Math.max(0, Math.min(MAX_QTY, Math.floor(qty)));

export function sanitizeCart(raw) {
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  return raw
    .filter((line) => typeof line?.id === "string" && Number.isFinite(line?.qty))
    .map((line) => ({ id: line.id, qty: clampQty(line.qty) }))
    .filter((line) => line.qty > 0 && !seen.has(line.id) && seen.add(line.id));
}

export function addToCart(cart, id) {
  const line = cart.find((l) => l.id === id);
  if (!line) return [...cart, { id, qty: 1 }];
  return setQuantity(cart, id, line.qty + 1);
}

export function setQuantity(cart, id, qty) {
  const next = clampQty(qty);
  if (next === 0) return cart.filter((l) => l.id !== id);
  return cart.map((l) => (l.id === id ? { ...l, qty: next } : l));
}

export function quantityOf(cart, id) {
  return cart.find((l) => l.id === id)?.qty ?? 0;
}

export function cartCount(cart) {
  return cart.reduce((sum, l) => sum + l.qty, 0);
}

// Joins the cart with the menu. Items no longer on the menu are left out.
export function cartLines(cart, menu) {
  const byId = new Map(menu.map((item) => [item.id, item]));
  return cart.filter((l) => byId.has(l.id)).map((l) => ({ ...byId.get(l.id), qty: l.qty }));
}

const round = (n) => Math.round(n * 100) / 100;

export function cartTotals(lines) {
  const subtotal = round(lines.reduce((sum, l) => sum + l.price * l.qty, 0));
  const tax = round(subtotal * TAX_RATE);
  return { subtotal, tax, total: round(subtotal + tax) };
}

export function formatPrice(amount) {
  return `₹${Number.isInteger(amount) ? amount : amount.toFixed(2)}`;
}
