import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useEffect,
} from "react";

const OrderContext = createContext(null);

const ORDER_STEPS = ["HOME", "MENU", "ORDER", "PAYMENT", "STATUS"];

const buildInitialOrder = () => ({
  items: [],
  stage: "HOME",
  payment: null,
  fulfilled: false,
});

const USER_STORAGE_KEY = "mayuri_user";
const ORDER_STORAGE_KEY = "mayuri_order";

const readFromStorage = (key, fallback) => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
};

const persistToStorage = (key, value) => {
  if (typeof window === "undefined") return;
  try {
    if (value === null || value === undefined) {
      window.localStorage.removeItem(key);
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    // ignore persistence errors (private browsing / storage disabled)
  }
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() =>
    readFromStorage(USER_STORAGE_KEY, null)
  );
  const [order, setOrder] = useState(() => {
    const stored = readFromStorage(ORDER_STORAGE_KEY, null);
    if (!stored) return buildInitialOrder();
    return {
      ...buildInitialOrder(),
      ...stored,
      items: stored.items || [],
      stage: stored.stage || "HOME",
    };
  });

  useEffect(() => {
    persistToStorage(USER_STORAGE_KEY, user);
  }, [user]);

  useEffect(() => {
    persistToStorage(ORDER_STORAGE_KEY, order);
  }, [order]);

  const login = useCallback((email) => {
    setUser({ email });
  }, []);

  const resetOrder = useCallback(() => {
    setOrder(buildInitialOrder());
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    resetOrder();
  }, [resetOrder]);

  const addItem = useCallback((item) => {
    setOrder((prev) => {
      const existing = prev.items.find((entry) => entry.id === item.id);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((entry) =>
            entry.id === item.id
              ? { ...entry, qty: entry.qty + 1 }
              : entry
          ),
          stage:
            ORDER_STEPS.indexOf(prev.stage) < ORDER_STEPS.indexOf("MENU")
              ? "MENU"
              : prev.stage,
        };
      }

      return {
        ...prev,
        items: [...prev.items, { ...item, qty: 1 }],
        stage:
          ORDER_STEPS.indexOf(prev.stage) < ORDER_STEPS.indexOf("MENU")
            ? "MENU"
            : prev.stage,
      };
    });
  }, []);

  const updateQuantity = useCallback((id, qty) => {
    setOrder((prev) => {
      const filtered =
        qty <= 0
          ? prev.items.filter((item) => item.id !== id)
          : prev.items.map((item) =>
              item.id === id ? { ...item, qty } : item
            );

      return {
        ...prev,
        items: filtered,
      };
    });
  }, []);

  const setStage = useCallback((targetStage) => {
    setOrder((prev) => {
      const prevIndex = ORDER_STEPS.indexOf(prev.stage);
      const targetIndex = ORDER_STEPS.indexOf(targetStage);
      if (targetIndex === -1 || targetIndex <= prevIndex) {
        return prev;
      }
      return {
        ...prev,
        stage: targetStage,
      };
    });
  }, []);

  const placeOrder = useCallback(() => {
    setOrder((prev) => ({
      ...prev,
      stage: "ORDER",
    }));
  }, []);

  const recordPayment = useCallback((payment) => {
    setOrder((prev) => ({
      ...prev,
      stage: "STATUS",
      payment,
    }));
  }, []);

  const completeOrder = useCallback(() => {
    setOrder((prev) => ({
      ...prev,
      fulfilled: true,
    }));
  }, []);

  const totals = useMemo(() => {
    const subtotal = order.items.reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );
    const taxes = subtotal * 0.05;
    const total = subtotal + taxes;
    return { subtotal, taxes, total };
  }, [order.items]);

  const isAuthenticated = Boolean(user);

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
    order,
    addItem,
    updateQuantity,
    placeOrder,
    recordPayment,
    completeOrder,
    resetOrder,
    totals,
    setStage,
    ORDER_STEPS,
  };

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return ctx;
};

