"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface CartContextValue {
  items: Record<number, number>;
  quantity: (dishIndex: number) => number;
  increment: (dishIndex: number) => void;
  decrement: (dishIndex: number) => void;
  totalCount: number;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "gooddays-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<number, number>>({});

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const increment = (dishIndex: number) => {
    setItems((prev) => ({ ...prev, [dishIndex]: (prev[dishIndex] ?? 0) + 1 }));
  };

  const decrement = (dishIndex: number) => {
    setItems((prev) => {
      const nextQty = (prev[dishIndex] ?? 0) - 1;
      const next = { ...prev };
      if (nextQty <= 0) {
        delete next[dishIndex];
      } else {
        next[dishIndex] = nextQty;
      }
      return next;
    });
  };

  const clear = () => setItems({});

  const totalCount = useMemo(
    () => Object.values(items).reduce((sum, qty) => sum + qty, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      quantity: (dishIndex: number) => items[dishIndex] ?? 0,
      increment,
      decrement,
      totalCount,
      clear,
    }),
    [items, totalCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
