import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { config } from "./config.js";
import { HttpError } from "./errors.js";
import authRoutes from "./routes/auth.js";
import menuRoutes from "./routes/menu.js";
import orderRoutes from "./routes/orders.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1); // behind Render's proxy, so rate limiting sees real addresses

  app.use(
    cors({
      // With no ALLOWED_ORIGINS set, any site may call the API. Logins use a
      // token header rather than cookies, so this is safe for a public demo.
      origin: config.allowedOrigins.length ? config.allowedOrigins : true,
    })
  );
  app.use(express.json({ limit: "20kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", database: mongoose.connection.readyState === 1 });
  });
  app.use("/api/auth", authRoutes);
  app.use("/api/menu", menuRoutes);
  app.use("/api/orders", orderRoutes);

  app.use((_req, res) => res.status(404).json({ error: "Not found" }));

  // Every error becomes { error: "message" }; unexpected ones are logged, not shown.
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON" });
    if (err.type === "entity.too.large") return res.status(413).json({ error: "Request too large" });
    console.error(err);
    res.status(500).json({ error: "Something went wrong. Please try again." });
  });

  return app;
}
