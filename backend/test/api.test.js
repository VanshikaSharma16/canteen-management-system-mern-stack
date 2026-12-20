import assert from "node:assert/strict";
import { after, before, beforeEach, describe, test } from "node:test";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";

process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-secret";

const { createApp } = await import("../src/app.js");
const { seedMenu, seedStaff } = await import("../src/seed.js");

let mongo;
let api;

before(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  api = request(createApp());
});

after(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

beforeEach(async () => {
  await mongoose.connection.db.dropDatabase();
  await Promise.all(Object.values(mongoose.models).map((m) => m.syncIndexes()));
  await seedMenu();
  await seedStaff({ name: "Kitchen", email: "staff@mayuri.test", password: "staff-pass-123" });
});

let userCount = 0;
async function signUp(overrides = {}) {
  userCount += 1;
  const res = await api
    .post("/api/auth/signup")
    .send({ name: "Asha", email: `asha${userCount}@example.com`, password: "secret-123", ...overrides });
  assert.equal(res.status, 201, res.body.error);
  return res.body;
}

async function staffToken() {
  const res = await api
    .post("/api/auth/login")
    .send({ email: "staff@mayuri.test", password: "staff-pass-123" });
  assert.equal(res.status, 200);
  return res.body.token;
}

const auth = (token) => ({ Authorization: `Bearer ${token}` });

async function placeOrder(token, body = {}) {
  return api
    .post("/api/orders")
    .set(auth(token))
    .send({
      items: [
        { id: "samosa", qty: 2 },
        { id: "tea-coffee", qty: 1 },
      ],
      payment: { method: "upi", reference: "UPI12345" },
      ...body,
    });
}

describe("accounts", () => {
  test("signs up, logs in and returns the current user without the password", async () => {
    const { token, user } = await signUp({ email: "Neha@Example.com", name: " Neha " });
    assert.equal(user.email, "neha@example.com");
    assert.equal(user.name, "Neha");
    assert.equal(user.role, "customer");
    assert.equal(user.passwordHash, undefined);

    const login = await api.post("/api/auth/login").send({ email: "neha@example.com", password: "secret-123" });
    assert.equal(login.status, 200);
    assert.ok(login.body.token);

    const me = await api.get("/api/auth/me").set(auth(token));
    assert.equal(me.body.user.email, "neha@example.com");
  });

  test("rejects bad sign-ups and duplicate emails", async () => {
    const bad = [
      [{ name: "A" }, /Name/],
      [{ email: "not-an-email" }, /valid email/],
      [{ password: "short" }, /at least 8/],
    ];
    for (const [overrides, message] of bad) {
      const res = await api
        .post("/api/auth/signup")
        .send({ name: "Asha", email: "x@example.com", password: "secret-123", ...overrides });
      assert.equal(res.status, 400);
      assert.match(res.body.error, message);
    }
    await signUp({ email: "same@example.com" });
    const dup = await api
      .post("/api/auth/signup")
      .send({ name: "Asha", email: "SAME@example.com", password: "secret-123" });
    assert.equal(dup.status, 409);
  });

  test("refuses a wrong password and a bad token", async () => {
    await signUp({ email: "ravi@example.com" });
    const res = await api.post("/api/auth/login").send({ email: "ravi@example.com", password: "wrong-pass" });
    assert.equal(res.status, 401);
    assert.equal(res.body.error, "Incorrect email or password");

    const me = await api.get("/api/auth/me").set(auth("not-a-token"));
    assert.equal(me.status, 401);
    assert.equal((await api.get("/api/orders/mine")).status, 401);
  });
});

describe("menu", () => {
  test("lists the menu for anyone", async () => {
    const res = await api.get("/api/menu");
    assert.equal(res.status, 200);
    assert.equal(res.body.items.length, 12);
    assert.deepEqual(Object.keys(res.body.items[0]).sort(), [
      "available", "category", "description", "id", "image", "name", "price", "sortOrder",
    ]);
  });

  test("only staff can mark an item sold out", async () => {
    const { token } = await signUp();
    const denied = await api.patch("/api/menu/samosa").set(auth(token)).send({ available: false });
    assert.equal(denied.status, 403);

    const ok = await api.patch("/api/menu/samosa").set(auth(await staffToken())).send({ available: false });
    assert.equal(ok.status, 200);
    assert.equal(ok.body.item.available, false);

    const order = await placeOrder(token);
    assert.equal(order.status, 400);
    assert.equal(order.body.error, "Sorry, Samosa is sold out");
  });
});

describe("orders", () => {
  test("works out prices on the server, ignoring prices sent by the browser", async () => {
    const { token } = await signUp();
    const res = await placeOrder(token, {
      items: [
        { id: "samosa", qty: 2, price: 1 },
        { id: "tea-coffee", qty: 1, price: 1 },
        { id: "samosa", qty: 1 },
      ],
    });
    assert.equal(res.status, 201, res.body.error);
    const { order } = res.body;
    assert.deepEqual(order.items, [
      { id: "samosa", name: "Samosa", price: 50, qty: 3 },
      { id: "tea-coffee", name: "Tea / Coffee", price: 40, qty: 1 },
    ]);
    assert.equal(order.subtotal, 190);
    assert.equal(order.tax, 9.5);
    assert.equal(order.total, 199.5);
    assert.equal(order.status, "placed");
    assert.equal(order.number, 1001);
    assert.equal((await placeOrder(token)).body.order.number, 1002);
  });

  test("checks the cart and payment", async () => {
    const { token } = await signUp();
    const cases = [
      [{ items: [] }, /empty/],
      [{ items: [{ id: "samosa", qty: 0 }] }, /valid id and quantity/],
      [{ items: [{ id: "samosa", qty: 21 }] }, /at most 20/],
      [{ items: [{ id: "pizza", qty: 1 }] }, /no longer on the menu/],
      [{ payment: { method: "bitcoin" } }, /payment method/],
      [{ payment: { method: "card", reference: "12" } }, /reference/],
    ];
    for (const [body, message] of cases) {
      const res = await placeOrder(token, body);
      assert.equal(res.status, 400, `expected 400 for ${JSON.stringify(body)}`);
      assert.match(res.body.error, message);
    }
    const cash = await placeOrder(token, { payment: { method: "cash", reference: "ignored" } });
    assert.equal(cash.status, 201);
    assert.equal(cash.body.order.payment.reference, "");
  });

  test("customers see only their own orders", async () => {
    const asha = await signUp();
    const ravi = await signUp();
    const { order } = (await placeOrder(asha.token)).body;

    const mine = await api.get("/api/orders/mine").set(auth(asha.token));
    assert.equal(mine.body.orders.length, 1);
    assert.equal((await api.get("/api/orders/mine").set(auth(ravi.token))).body.orders.length, 0);

    assert.equal((await api.get(`/api/orders/${order.id}`).set(auth(asha.token))).status, 200);
    assert.equal((await api.get(`/api/orders/${order.id}`).set(auth(ravi.token))).status, 404);
    assert.equal((await api.get("/api/orders/not-an-id").set(auth(asha.token))).status, 404);
    assert.equal((await api.get("/api/orders").set(auth(asha.token))).status, 403);
  });

  test("the kitchen moves an order through each status, in order", async () => {
    const { token } = await signUp();
    const staff = await staffToken();
    const { order } = (await placeOrder(token)).body;
    const move = (status) =>
      api.patch(`/api/orders/${order.id}/status`).set(auth(staff)).send({ status });

    assert.equal((await move("ready")).status, 400); // can't skip preparing
    for (const status of ["preparing", "ready", "collected"]) {
      const res = await move(status);
      assert.equal(res.status, 200, res.body.error);
      assert.equal(res.body.order.status, status);
    }
    const done = (await api.get(`/api/orders/${order.id}`).set(auth(token))).body.order;
    assert.deepEqual(done.history.map((h) => h.status), ["placed", "preparing", "ready", "collected"]);

    const customerTry = await api
      .patch(`/api/orders/${order.id}/status`)
      .set(auth(token))
      .send({ status: "ready" });
    assert.equal(customerTry.status, 403);
  });

  test("the kitchen queue shows active orders, oldest first", async () => {
    const { token } = await signUp();
    const staff = await staffToken();
    const first = (await placeOrder(token)).body.order;
    const second = (await placeOrder(token)).body.order;
    await api.patch(`/api/orders/${first.id}/status`).set(auth(staff)).send({ status: "preparing" });
    await api.post(`/api/orders/${second.id}/cancel`).set(auth(token));

    const queue = (await api.get("/api/orders").set(auth(staff))).body.orders;
    assert.deepEqual(queue.map((o) => o.number), [first.number]);
    const all = (await api.get("/api/orders?scope=all").set(auth(staff))).body.orders;
    assert.deepEqual(all.map((o) => o.number), [second.number, first.number]);
  });

  test("customers can cancel only before the kitchen starts", async () => {
    const { token } = await signUp();
    const other = await signUp();
    const staff = await staffToken();
    const a = (await placeOrder(token)).body.order;
    const b = (await placeOrder(token)).body.order;

    assert.equal((await api.post(`/api/orders/${a.id}/cancel`).set(auth(other.token))).status, 404);
    const cancelled = await api.post(`/api/orders/${a.id}/cancel`).set(auth(token));
    assert.equal(cancelled.body.order.status, "cancelled");

    await api.patch(`/api/orders/${b.id}/status`).set(auth(staff)).send({ status: "preparing" });
    const late = await api.post(`/api/orders/${b.id}/cancel`).set(auth(token));
    assert.equal(late.status, 400);
  });

  test("staff accounts can't place orders", async () => {
    const res = await placeOrder(await staffToken());
    assert.equal(res.status, 403);
  });
});

test("health check and unknown routes", async () => {
  assert.deepEqual((await api.get("/api/health")).body, { status: "ok", database: true });
  assert.equal((await api.get("/api/nope")).status, 404);
  const bad = await api.post("/api/auth/login").set("Content-Type", "application/json").send("{bad json");
  assert.equal(bad.status, 400);
});
