export const sections = {
  orders: {
    title: "Orders",
    singular: "order",
    action: "New order",
    description: "Track each inquiry from first contact through service.",
  },
  menu: {
    title: "Menu",
    singular: "dish",
    action: "Add dish",
    description: "Manage the dishes, translations and recipes on your menu.",
  },
  inventory: {
    title: "Ingredients",
    singular: "ingredient",
    action: "Add ingredient",
    description:
      "Compare stock on hand with recipe quantities reserved for confirmed and preparing orders.",
  },
  stocktakes: {
    title: "Stock journal",
    singular: "stock entry",
    action: "Record stock",
    description:
      "Record a physical count or delivery. Completed orders post their ingredient usage here.",
  },
  accounting: {
    title: "Cash ledger",
    singular: "transaction",
    action: "Record transaction",
    description:
      "Track money received and paid in Philippine pesos. Link payments to their catering order.",
  },
} as const;
export type Section = keyof typeof sections;
export const isSection = (key: string): key is Section =>
  Object.hasOwn(sections, key);
export const units = ["kg", "g", "L", "mL", "pcs", "packs"] as const;
