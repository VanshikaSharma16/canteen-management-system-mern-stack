import { describe, expect, test } from "vitest";
import {
  addToCart,
  cartCount,
  cartLines,
  cartTotals,
  formatPrice,
  quantityOf,
  sanitizeCart,
  setQuantity,
} from "./cart";
import { validateSignup } from "./validate";

const menu = [
  { id: "samosa", name: "Samosa", price: 50, available: true },
  { id: "tea", name: "Tea", price: 40, available: true },
];

describe("cart", () => {
  test("adds items and counts them", () => {
    let cart = addToCart([], "samosa");
    cart = addToCart(cart, "samosa");
    cart = addToCart(cart, "tea");
    expect(cart).toEqual([
      { id: "samosa", qty: 2 },
      { id: "tea", qty: 1 },
    ]);
    expect(cartCount(cart)).toBe(3);
    expect(quantityOf(cart, "samosa")).toBe(2);
    expect(quantityOf(cart, "momos")).toBe(0);
  });

  test("changes quantity, removes at zero and caps at 20", () => {
    const cart = [{ id: "samosa", qty: 2 }];
    expect(setQuantity(cart, "samosa", 5)).toEqual([{ id: "samosa", qty: 5 }]);
    expect(setQuantity(cart, "samosa", 0)).toEqual([]);
    expect(setQuantity(cart, "samosa", 99)).toEqual([{ id: "samosa", qty: 20 }]);
    expect(addToCart([{ id: "samosa", qty: 20 }], "samosa")).toEqual([{ id: "samosa", qty: 20 }]);
  });

  test("joins the cart with the menu and works out GST", () => {
    const lines = cartLines(
      [
        { id: "samosa", qty: 3 },
        { id: "tea", qty: 1 },
        { id: "gone", qty: 1 },
      ],
      menu
    );
    expect(lines.map((l) => l.name)).toEqual(["Samosa", "Tea"]);
    expect(cartTotals(lines)).toEqual({ subtotal: 190, tax: 9.5, total: 199.5 });
    expect(cartTotals([])).toEqual({ subtotal: 0, tax: 0, total: 0 });
  });

  test("cleans up a cart saved in the browser", () => {
    expect(sanitizeCart(null)).toEqual([]);
    expect(
      sanitizeCart([{ id: "a", qty: 2 }, { id: "a", qty: 5 }, { id: "b", qty: 0 }, { qty: 1 }, "x", { id: "c", qty: 50 }])
    ).toEqual([
      { id: "a", qty: 2 },
      { id: "c", qty: 20 },
    ]);
  });

  test("formats prices in rupees", () => {
    expect(formatPrice(50)).toBe("₹50");
    expect(formatPrice(9.5)).toBe("₹9.50");
  });
});

describe("sign-up form", () => {
  const good = { name: "Asha", email: "asha@example.com", password: "secret-123", confirmPassword: "secret-123" };

  test("accepts a valid form", () => {
    expect(validateSignup(good)).toEqual({});
  });

  test("explains each problem", () => {
    expect(validateSignup({ name: " ", email: "nope", password: "short", confirmPassword: "other" })).toEqual({
      name: "Please enter your name.",
      email: "Please enter a valid email address.",
      password: "Use at least 8 characters.",
      confirmPassword: "Passwords don't match.",
    });
  });
});
