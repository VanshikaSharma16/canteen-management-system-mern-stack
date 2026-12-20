import crypto from "node:crypto";
import "dotenv/config";

const env = process.env;
const isProduction = env.NODE_ENV === "production";

if (isProduction && !env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be set in production");
}
if (isProduction && !env.MONGODB_URI) {
  throw new Error("MONGODB_URI must be set in production");
}

export const config = {
  isProduction,
  isTest: env.NODE_ENV === "test",
  port: Number(env.PORT) || 5050,
  mongoUri: env.MONGODB_URI || "",
  // Without a secret in development, a random one is used, so logins last until restart.
  jwtSecret: env.JWT_SECRET || crypto.randomBytes(32).toString("hex"),
  jwtExpiresIn: env.JWT_EXPIRES_IN || "7d",
  allowedOrigins: (env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
  staffName: env.STAFF_NAME || "Kitchen Staff",
  staffEmail: env.STAFF_EMAIL || "",
  staffPassword: env.STAFF_PASSWORD || "",
  taxRate: 0.05,
};
