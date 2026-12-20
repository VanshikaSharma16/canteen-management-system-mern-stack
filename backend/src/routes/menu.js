import { Router } from "express";
import { badRequest, notFound } from "../errors.js";
import { requireAuth, requireStaff } from "../middleware/auth.js";
import MenuItem from "../models/MenuItem.js";

const router = Router();

router.get("/", async (_req, res) => {
  const items = await MenuItem.find().sort({ sortOrder: 1 });
  res.json({ items });
});

// Staff can mark an item as sold out, or back in stock.
router.patch("/:id", requireAuth, requireStaff, async (req, res) => {
  const { available } = req.body ?? {};
  if (typeof available !== "boolean") throw badRequest("available must be true or false");

  const item = await MenuItem.findOneAndUpdate(
    { slug: req.params.id },
    { available },
    { new: true }
  );
  if (!item) throw notFound("Menu item not found");
  res.json({ item });
});

export default router;
