import { useCallback, useEffect, useMemo, useState } from "react";
import { apiRequest } from "../lib/api";
import {
  addToCart as add,
  cartCount,
  cartLines,
  cartTotals,
  sanitizeCart,
  setQuantity as setQty,
} from "../lib/cart";
import { AppContext } from "./appContext";

const SESSION_KEY = "mayuri_session";
const CART_KEY = "mayuri_cart";

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage blocked: the app still works for this visit
  }
}

export function AppProvider({ children }) {
  const [session, setSession] = useState(() => {
    const saved = read(SESSION_KEY);
    return saved?.token && saved?.user ? saved : null;
  });
  const [cart, setCart] = useState(() => sanitizeCart(read(CART_KEY)));
  const [menu, setMenu] = useState([]);
  const [menuState, setMenuState] = useState({ status: "loading", error: "" });

  useEffect(() => write(SESSION_KEY, session), [session]);
  useEffect(() => write(CART_KEY, cart), [cart]);

  const token = session?.token;
  const user = session?.user ?? null;

  const logout = useCallback(() => setSession(null), []);

  // Calls the API as the logged-in user. A rejected login logs the user out.
  const request = useCallback(
    async (path, options = {}) => {
      try {
        return await apiRequest(path, { ...options, token });
      } catch (err) {
        if (err.status === 401 && token) setSession(null);
        throw err;
      }
    },
    [token]
  );

  const loadMenu = useCallback(async () => {
    setMenuState((s) => (s.status === "ready" ? s : { status: "loading", error: "" }));
    try {
      const { items } = await apiRequest("/menu");
      setMenu(items);
      setMenuState({ status: "ready", error: "" });
    } catch (err) {
      setMenuState({ status: "error", error: err.message });
    }
  }, []);

  useEffect(() => {
    loadMenu();
  }, [loadMenu]);

  // Check that a saved login is still valid when the app opens.
  useEffect(() => {
    if (!token) return;
    apiRequest("/auth/me", { token })
      .then(({ user: fresh }) => setSession((s) => (s ? { ...s, user: fresh } : s)))
      .catch((err) => {
        if (err.status === 401) setSession(null);
      });
  }, [token]);

  // Drop cart items that are no longer on the menu.
  useEffect(() => {
    if (menuState.status !== "ready") return;
    setCart((c) => {
      const known = c.filter((l) => menu.some((m) => m.id === l.id));
      return known.length === c.length ? c : known;
    });
  }, [menu, menuState.status]);

  const login = useCallback(async (email, password) => {
    const data = await apiRequest("/auth/login", { method: "POST", body: { email, password } });
    setSession(data);
    return data.user;
  }, []);

  const signup = useCallback(async ({ name, email, password }) => {
    const data = await apiRequest("/auth/signup", {
      method: "POST",
      body: { name, email, password },
    });
    setSession(data);
    return data.user;
  }, []);

  const addToCart = useCallback((id) => setCart((c) => add(c, id)), []);
  const setQuantity = useCallback((id, qty) => setCart((c) => setQty(c, id, qty)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const updateMenuItem = useCallback((item) => {
    setMenu((m) => m.map((x) => (x.id === item.id ? item : x)));
  }, []);

  const lines = useMemo(() => cartLines(cart, menu), [cart, menu]);
  const totals = useMemo(() => cartTotals(lines), [lines]);

  const placeOrder = useCallback(
    async (payment) => {
      const { order } = await request("/orders", {
        method: "POST",
        body: { items: cart.map(({ id, qty }) => ({ id, qty })), payment },
      });
      setCart([]);
      return order;
    },
    [cart, request]
  );

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isStaff: user?.role === "staff",
    login,
    signup,
    logout,
    request,
    menu,
    menuState,
    loadMenu,
    updateMenuItem,
    cart,
    cartCount: cartCount(cart),
    lines,
    totals,
    addToCart,
    setQuantity,
    clearCart,
    placeOrder,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
