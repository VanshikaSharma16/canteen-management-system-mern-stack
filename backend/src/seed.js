import bcrypt from "bcryptjs";
import { config } from "./config.js";
import { MENU } from "./data/menu.js";
import MenuItem from "./models/MenuItem.js";
import User from "./models/User.js";

// Adds the starting menu if the database has none yet.
export async function seedMenu() {
  if ((await MenuItem.estimatedDocumentCount()) > 0) return;
  await MenuItem.insertMany(MENU.map((item, i) => ({ ...item, sortOrder: i })));
  console.log(`Added ${MENU.length} menu items`);
}

// Creates the staff account from STAFF_EMAIL and STAFF_PASSWORD, if they are set.
export async function seedStaff({ name, email, password } = {
  name: config.staffName,
  email: config.staffEmail,
  password: config.staffPassword,
}) {
  if (!email || !password) return;
  const lower = email.toLowerCase();
  const existing = await User.findOne({ email: lower });
  if (existing) {
    if (existing.role !== "staff") {
      existing.role = "staff";
      await existing.save();
    }
    return;
  }
  await User.create({
    name,
    email: lower,
    passwordHash: await bcrypt.hash(password, 10),
    role: "staff",
  });
  console.log(`Created staff account ${lower}`);
}
