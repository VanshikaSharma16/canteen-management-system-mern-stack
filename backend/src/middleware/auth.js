import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { forbidden, unauthorized } from "../errors.js";
import User from "../models/User.js";

export function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
}

// Reads "Authorization: Bearer <token>" and puts the logged-in user on req.user.
export async function requireAuth(req, _res, next) {
  const header = req.get("authorization") || "";
  const [scheme, token] = header.split(" ");
  if (scheme !== "Bearer" || !token) throw unauthorized();

  let payload;
  try {
    payload = jwt.verify(token, config.jwtSecret);
  } catch {
    throw unauthorized("Your session has expired. Please log in again.");
  }

  const user = await User.findById(payload.sub);
  if (!user) throw unauthorized("Your session has expired. Please log in again.");
  req.user = user;
  next();
}

export function requireStaff(req, _res, next) {
  if (req.user?.role !== "staff") throw forbidden("Only canteen staff can do that");
  next();
}
