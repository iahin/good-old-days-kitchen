import { z } from "zod";
import { photos } from "./seed.mjs";
import { orderNoteLimit, statuses } from "./model";
const text = (max: number) => z.string().trim().min(1).max(max);
const optionalMoney = z
  .string()
  .trim()
  .regex(
    /^(?:\d{1,7}(?:\.\d{1,2})?)?$/,
    "Enter a positive peso amount with up to two decimal places.",
  )
  .transform((value) => (value ? Math.round(Number(value) * 100) : null))
  .refine(
    (value) => value === null || value <= 100000000,
    "Amount is too large.",
  );
const copy = z.object({ name: text(100), desc: text(650), tag: text(60) });
const image = z
  .string()
  .trim()
  .max(1500)
  .refine((value) => {
    if (
      !value ||
      photos.includes(value) ||
      (value.startsWith("/media/") &&
        z.uuid().safeParse(value.slice(7)).success)
    )
      return true;
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password;
    } catch {
      return false;
    }
  }, "Choose a kitchen photo or enter an HTTPS image URL.");
export const menuInput = z.object({
  category: z.enum(["mains", "sides"]),
  image,
  price: optionalMoney,
  published: z.boolean(),
  copy: z.object({ en: copy, tl: copy.optional(), pam: copy.optional() }),
});
export const selection = z
  .array(
    z.object({
      id: z.number().int().min(0).max(2147483647),
      qty: z.number().int().min(1).max(999),
    }),
  )
  .min(1, "Add at least one dish.")
  .max(60)
  .refine(
    (lines) => new Set(lines.map((l) => l.id)).size === lines.length,
    "Each dish can appear only once.",
  );
const eventDate = z
  .union([z.literal(""), z.iso.date()])
  .transform((value) => value || null);
export const inquiryInput = z.object({
  requestId: z.uuid(),
  customer: text(120),
  contact: text(160),
  eventDate,
  notes: z.string().trim().max(orderNoteLimit),
  items: selection,
});
export const orderInput = inquiryInput.extend({
  status: z.enum(statuses),
  quote: optionalMoney,
});
export const field = (form: FormData, key: string) =>
  String(form.get(key) ?? "");
export function readSelection(form: FormData) {
  try {
    return JSON.parse(field(form, "items"));
  } catch {
    return null;
  }
}
