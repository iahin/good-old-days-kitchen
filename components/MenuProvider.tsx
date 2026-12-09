"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { MenuItem } from "@/lib/kitchen/model";
const MenuContext = createContext<{
  items: MenuItem[];
  tracked: boolean;
  prototype: boolean;
} | null>(null);
export function MenuProvider({
  items,
  tracked,
  prototype,
  children,
}: {
  items: MenuItem[];
  tracked: boolean;
  prototype: boolean;
  children: ReactNode;
}) {
  return (
    <MenuContext.Provider value={{ items, tracked, prototype }}>
      {children}
    </MenuContext.Provider>
  );
}
export function useMenu() {
  const value = useContext(MenuContext);
  if (!value) throw new Error("MenuProvider is required");
  return value;
}
