import bcrypt from "bcryptjs";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { config } from "../config.js";
import { badRequest, conflict, unauthorized } from "../errors.js";
import { requireAuth, signToken } from "../middleware/auth.js";
import User from "../models/User.js";

const router = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Slows down password guessing: 20 tries per 15 minutes from one address.
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skip: () => config.isTest,
  message: { error: "Too many attempts. Please wait a few minutes and try again." },
});

const text = (value) => (typeof value === "string" ? value.trim() : "");

router.post("/signup", limiter, async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (name.length < 2 || name.length > 50) throw badRequest("Name must be 2 to 50 characters");
  if (!EMAIL_RE.test(email)) throw badRequest("Please enter a valid email address");
  if (password.length < 8 || password.length > 100) {
    throw badRequest("Password must be at least 8 characters");
  }
  if (await User.exists({ email })) throw conflict("An account with this email already exists");

  const user = await User.create({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
  });
  res.status(201).json({ token: signToken(user), user });
});

router.post("/login", limiter, async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  if (!email || !password) throw badRequest("Please enter your email and password");

  const user = await User.findOne({ email });
  const ok = user && (await bcrypt.compare(password, user.passwordHash));
  if (!ok) throw unauthorized("Incorrect email or password");

  res.json({ token: signToken(user), user });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: req.user });
});

export default router;
