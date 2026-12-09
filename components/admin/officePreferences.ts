"use client";
import { useSyncExternalStore } from "react";
const key = "gooddays-office-views-v1",
  event = "gooddays-office-views";
let fallback: string | null = null;
function read() {
  try {
    return fallback ?? localStorage.getItem(key) ?? "{}";
  } catch {
    return fallback ?? "{}";
  }
}
function subscribe(fn: () => void) {
  window.addEventListener(event, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(event, fn);
    window.removeEventListener("storage", fn);
  };
}
type Preferences = {
  compact?: boolean;
  rail?: boolean;
  tone?: string;
  hiddenPanels?: string[];
  columns?: Record<string, string[]>;
};
function decode(raw: string): Preferences {
  try {
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : {};
  } catch {
    return {};
  }
}
export function useOfficePreferences() {
  return decode(useSyncExternalStore(subscribe, read, () => "{}"));
}
export function updateView(update: (prefs: Preferences) => Preferences) {
  const value = JSON.stringify(update(decode(read())));
  try {
    localStorage.setItem(key, value);
    fallback = null;
  } catch {
    fallback = value;
  }
  window.dispatchEvent(new Event(event));
}
export const panels = [
  ["upcoming", "Upcoming service"],
  ["inquiries", "Awaiting a reply"],
  ["activity", "Order activity"],
  ["dishes", "Most requested dishes"],
] as const;
