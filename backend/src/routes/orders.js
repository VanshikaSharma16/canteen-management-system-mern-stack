import { Router } from "express";
import mongoose from "mongoose";
import { config } from "../config.js";
import { badRequest, forbidden, notFound } from "../errors.js";
import { requireAuth, requireStaff } from "../middleware/auth.js";
import { nextSequence } from "../models/Counter.js";
import MenuItem from "../models/MenuItem.js";
import Order, { NEXT_STATUS, PAYMENT_METHODS } from "../models/Order.js";

const router = Router();
router.use(requireAuth);

const ACTIVE = ["placed", "preparing", "ready"];
const MAX_QTY = 20;
const roundMoney = (n) => Math.round(n * 100) / 100;

async function findOrder(id) {
  if (!mongoose.isValidObjectId(id)) throw notFound("Order not found");
  const order = await Order.findById(id);
  if (!order) throw notFound("Order not found");
  return order;
}

function canSee(user, order) {
  return user.role === "staff" || order.user.equals(user._id);
}

// Place an order. Prices always come from the database, never from the browser.
router.post("/", async (req, res) => {
  if (req.user.role === "staff") throw forbidden("Staff accounts can't place orders");

  const lines = Array.isArray(req.body?.items) ? req.body.items : [];
  if (lines.length === 0) throw badRequest("Your cart is empty");

  const qtyById = new Map();
  for (const line of lines) {
    const qty = Number(line?.qty);
    if (typeof line?.id !== "string" || !Number.isInteger(qty) || qty < 1) {
      throw badRequest("Each item needs a valid id and quantity");
    }
    qtyById.set(line.id, (qtyById.get(line.id) ?? 0) + qty);
  }
  for (const qty of qtyById.values()) {
    if (qty > MAX_QTY) throw badRequest(`You can order at most ${MAX_QTY} of one item`);
  }

  const method = req.body?.payment?.method;
  const reference = typeof req.body?.payment?.reference === "string" ? req.body.payment.reference.trim() : "";
  if (!PAYMENT_METHODS.includes(method)) throw badRequest("Please choose a payment method");
  if (method !== "cash" && (reference.length < 4 || reference.length > 40)) {
    throw badRequest("Please enter the payment reference (at least 4 characters)");
  }

  const menu = await MenuItem.find({ slug: { $in: [...qtyById.keys()] } });
  const bySlug = new Map(menu.map((m) => [m.slug, m]));
  const items = [];
  for (const [id, qty] of qtyById) {
    const item = bySlug.get(id);
    if (!item) throw badRequest("One of the items is no longer on the menu");
    if (!item.available) throw badRequest(`Sorry, ${item.name} is sold out`);
    items.push({ id, name: item.name, price: item.price, qty });
  }

  const subtotal = roundMoney(items.reduce((sum, i) => sum + i.price * i.qty, 0));
  const tax = roundMoney(subtotal * config.taxRate);

  const order = await Order.create({
    number: 1000 + (await nextSequence("order")),
    user: req.user._id,
    customerName: req.user.name,
    items,
    subtotal,
    tax,
    total: roundMoney(subtotal + tax),
    payment: { method, reference: method === "cash" ? "" : reference },
    status: "placed",
    history: [{ status: "placed" }],
  });
  res.status(201).json({ order });
});

router.get("/mine", async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50);
  res.json({ orders });
});

// Staff: the kitchen queue (oldest first), or recent orders of every status.
router.get("/", requireStaff, async (req, res) => {
  const orders =
    req.query.scope === "all"
      ? await Order.find().sort({ createdAt: -1 }).limit(100)
      : await Order.find({ status: { $in: ACTIVE } }).sort({ createdAt: 1 });
  res.json({ orders });
});

router.get("/:id", async (req, res) => {
  const order = await findOrder(req.params.id);
  if (!canSee(req.user, order)) throw notFound("Order not found");
  res.json({ order });
});

// Customers can cancel an order until the kitchen starts on it.
router.post("/:id/cancel", async (req, res) => {
  const order = await findOrder(req.params.id);
  if (!order.user.equals(req.user._id)) throw notFound("Order not found");
  if (order.status !== "placed") throw badRequest("This order can no longer be cancelled");

  order.status = "cancelled";
  order.history.push({ status: "cancelled" });
  await order.save();
  res.json({ order });
});

router.patch("/:id/status", requireStaff, async (req, res) => {
  const order = await findOrder(req.params.id);
  const { status } = req.body ?? {};
  if (!NEXT_STATUS[order.status].includes(status)) {
    throw badRequest(`An order that is ${order.status} can't be marked ${status}`);
  }
  order.status = status;
  order.history.push({ status });
  await order.save();
  res.json({ order });
});

export default router;
