"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { MenuItem } from "@/lib/kitchen/model";
const MenuContext = createContext<{
  items: MenuItem[];
  tracked: boolean;
} | null>(null);
export function MenuProvider({
  items,
  tracked,
  children,
}: {
  items: MenuItem[];
  tracked: boolean;
  children: ReactNode;
}) {
  return (
    <MenuContext.Provider value={{ items, tracked }}>
      {children}
    </MenuContext.Provider>
  );
}
export function useMenu() {
  const value = useContext(MenuContext);
  if (!value) throw new Error("MenuProvider is required");
  return value;
}
