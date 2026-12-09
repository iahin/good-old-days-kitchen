import type { Lang } from "@/lib/i18n/catalog";

export type DishCopy = { name: string; desc: string; tag: string };
export type MenuItem = {
  id: number;
  category: "mains" | "sides";
  copy: Partial<Record<Lang, DishCopy>> & { en: DishCopy };
  image: string;
  price_cents: number | null;
  published: boolean;
  version: number;
};
export const statuses = [
  "Inquiry",
  "Confirmed",
  "Preparing",
  "Completed",
  "Cancelled",
] as const;
export type Status = (typeof statuses)[number];
export type Line = {
  recipe?: { id: number; qty: number }[];
  id: number;
  name: string;
  qty: number;
  price_cents: number | null;
};
export type Order = {
  tracking_token: string;
  id: string;
  customer: string;
  contact: string;
  event_date: string | null;
  notes: string;
  source: "website" | "staff";
  status: Status;
  lines: Line[];
  quote_cents: number | null;
  created_at: string | Date;
  version: number;
};
export type OrderEvent = {
  actor: string;
  detail: string;
  at: Date | string;
  status_after: Status | null;
};
export const orderNoteLimit = 2000;
export type Result = { error?: string; field?: string };
export const price = (cents: number) =>
  new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    maximumFractionDigits: 2,
  }).format(cents / 100);
export const ref = (id: string) => "GD-" + id.slice(0, 8).toUpperCase();
export const eventDate = (date: string | null) =>
  date
    ? new Intl.DateTimeFormat("en-PH", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }).format(new Date(date + "T00:00:00Z"))
    : "To be arranged";
