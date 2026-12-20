import mongoose from "mongoose";

export const ORDER_STATUSES = ["placed", "preparing", "ready", "collected", "cancelled"];

// Which status each status may move to.
export const NEXT_STATUS = {
  placed: ["preparing", "cancelled"],
  preparing: ["ready"],
  ready: ["collected"],
  collected: [],
  cancelled: [],
};

export const PAYMENT_METHODS = ["upi", "card", "cash"];

const orderSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    customerName: { type: String, required: true },
    items: [
      {
        _id: false,
        id: { type: String, required: true },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        qty: { type: Number, required: true, min: 1 },
      },
    ],
    subtotal: { type: Number, required: true },
    tax: { type: Number, required: true },
    total: { type: Number, required: true },
    payment: {
      method: { type: String, enum: PAYMENT_METHODS, required: true },
      reference: { type: String, default: "" },
    },
    status: { type: String, enum: ORDER_STATUSES, default: "placed", index: true },
    history: [
      {
        _id: false,
        status: { type: String, enum: ORDER_STATUSES, required: true },
        at: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        ret.user = ret.user?.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export default mongoose.model("Order", orderSchema);
