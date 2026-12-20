import mongoose from "mongoose";
import { createApp } from "./app.js";
import { config } from "./config.js";
import { seedMenu, seedStaff } from "./seed.js";

async function connect() {
  if (config.mongoUri) {
    await mongoose.connect(config.mongoUri);
    console.log("Connected to MongoDB");
    return;
  }
  // No MONGODB_URI in development: run a temporary database in memory.
  // Its data is lost when the server stops.
  const { MongoMemoryServer } = await import("mongodb-memory-server");
  const mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  console.log("No MONGODB_URI set: using a temporary in-memory database");
}

await connect();
await seedMenu();
await seedStaff();

createApp().listen(config.port, () => {
  console.log(`API listening on http://localhost:${config.port}`);
});
