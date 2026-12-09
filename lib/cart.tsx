"use client";
import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useMenu } from "@/components/MenuProvider";

const key = "gooddays-cart";
const event = "kitchen-cart-change";
let fallback: string | null = null;
function read() {
  try {
    return fallback ?? localStorage.getItem(key) ?? "{}";
  } catch {
    return fallback ?? "{}";
  }
}
function parse(raw: string): Record<number, number> {
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) return {};
    return Object.fromEntries(
      Object.entries(data).filter((entry): entry is [string, number] => {
        const [id, q] = entry;
        return (
          /^\d+$/.test(id) &&
          typeof q === "number" &&
          Number.isInteger(q) &&
          q > 0 &&
          q <= 999
        );
      }),
    );
  } catch {
    return {};
  }
}
function save(items: Record<number, number>) {
  const value = JSON.stringify(items);
  try {
    localStorage.setItem(key, value);
    fallback = null;
  } catch {
    fallback = value;
  }
  window.dispatchEvent(new Event(event));
}
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(event, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(event, notify);
  };
}
function change(id: number, delta: number) {
  const items = parse(read()),
    next = Math.min(999, (items[id] ?? 0) + delta);
  if (next <= 0) delete items[id];
  else items[id] = next;
  save(items);
}
type Cart = {
  items: Record<number, number>;
  quantity: (id: number) => number;
  increment: (id: number) => void;
  decrement: (id: number) => void;
  clear: () => void;
  totalCount: number;
};
const Context = createContext<Cart | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const { items: menu } = useMenu();
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  const cart = useMemo<Cart>(() => {
    const saved = parse(raw);
    const items = Object.fromEntries(
      menu.filter((d) => saved[d.id]).map((d) => [d.id, saved[d.id]]),
    );
    return {
      items,
      quantity: (id) => items[id] ?? 0,
      increment: (id) => change(id, 1),
      decrement: (id) => change(id, -1),
      clear: () => save({}),
      totalCount: Object.values(items).reduce((a, b) => a + b, 0),
    };
  }, [raw, menu]);
  return <Context.Provider value={cart}>{children}</Context.Provider>;
}
export function useCart() {
  const cart = useContext(Context);
  if (!cart) throw new Error("CartProvider is required");
  return cart;
}
