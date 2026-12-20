import mongoose from "mongoose";

const menuItemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    category: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, default: "" },
    available: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  {
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret.slug;
        delete ret._id;
        delete ret.__v;
        delete ret.slug;
        return ret;
      },
    },
  }
);

export default mongoose.model("MenuItem", menuItemSchema);
