import "server-only";
import { captureCustomerEmail } from "./customer-emails";
import { z } from "zod";
import { database, InputError, type Transaction } from "./db";
import { field, menuInput, orderInput, readSelection } from "./validation";
import { createOrder, editOrder, removeOrder } from "./orders";
import type { Order } from "./model";
import { units, type Section } from "./sections";

const tableNames = {
  menu: "menu",
  inventory: "ingredients",
  stocktakes: "stock_moves",
  accounting: "ledger",
} as const;
const quantity = z
  .string()
  .regex(
    /^\d{1,7}(?:\.\d{1,3})?$/,
    "Use a quantity with up to three decimal places.",
  )
  .transform(Number);
const required = (limit: number) => z.string().trim().min(1).max(limit);
const ingredientInput = z
  .object({
    name: required(120),
    unit: z.enum(units),
    reorder_level: quantity,
    target: quantity,
  })
  .refine(
    (d) => d.target >= d.reorder_level,
    "Target stock must cover the reorder level.",
  );
const stockInput = z
  .object({
    ingredient_id: z.coerce.number().int().positive(),
    kind: z.enum(["Count", "Delivery"]),
    qty: quantity,
    note: z.string().trim().max(500),
  })
  .refine(
    (d) => d.kind === "Count" || d.qty > 0,
    "Deliveries must be greater than zero.",
  );
const ledgerInput = z.object({
  direction: z.enum(["Income", "Expense", "Customer refund"]),
  posted: z.iso.date(),
  category: required(100),
  description: required(500),
  amount: z
    .string()
    .regex(/^\d{1,7}(?:\.\d{1,2})?$/)
    .transform((v) => Math.round(Number(v) * 100))
    .refine((v) => v > 0, "Enter an amount greater than zero."),
  order_id: z.union([
    z.literal(""),
    z.uuid(),
    z
      .string()
      .trim()
      .regex(/^GD-[a-f0-9]{8}$/i, "Use the GD order reference."),
  ]),
});
const recipeInput = z
  .array(
    z.object({
      id: z.number().int().positive(),
      qty: z.number().positive().max(1000000).multipleOf(0.001),
    }),
  )
  .max(200)
  .refine(
    (lines) => new Set(lines.map((r) => r.id)).size === lines.length,
    "Each ingredient can appear once.",
  );
function assertCurrent(row: unknown) {
  if (!row)
    throw new InputError(
      "This record changed or was deleted. Reload before saving.",
    );
}
type SectionTable = keyof typeof tableNames;
type Values = Record<
  string,
  string | number | boolean | null | ReturnType<Transaction["json"]>
>;
async function write(
  tx: Transaction,
  section: SectionTable,
  id: number | null,
  version: number,
  values: Values,
) {
  const table = tx("kitchen." + tableNames[section]);
  const [row] =
    id === null
      ? await tx`insert into ${table} ${tx(values)} returning id`
      : await tx`update ${table} set ${tx(values)},version=version+1 where id=${id} and version=${version} and deleted_at is null returning id`;
  assertCurrent(row);
  return Number(row.id);
}
async function activeIngredient(tx: Transaction, id: number) {
  const [row] =
    await tx`select id from kitchen.ingredients where id=${id} and deleted_at is null for update`;
  if (!row) throw new InputError("Choose an active ingredient.");
}
export async function save(
  section: Section,
  key: string | null,
  version: number,
  form: FormData,
  actor: string,
) {
  const data = Object.fromEntries(form);
  if (section === "orders") {
    const draft = orderInput.parse({ ...data, items: readSelection(form) });
    if (key) return editOrder(z.uuid().parse(key), version, draft, actor);
    return createOrder(draft, actor, "staff");
  }
  const id =
    key === null ? null : z.coerce.number().int().nonnegative().parse(key);
  return database().begin(async (tx) => {
    if (section === "menu") {
      const copies = Object.fromEntries(
        ["en", "tl", "pam"].flatMap((lang) => {
          const copy = {
            name: field(form, lang + "_name"),
            desc: field(form, lang + "_desc"),
            tag: field(form, lang + "_tag"),
          };
          return lang === "en" || Object.values(copy).some((v) => v.trim())
            ? [[lang, copy]]
            : [];
        }),
      );
      const d = menuInput.parse({
        ...data,
        copy: copies,
        published: form.has("published"),
      });
      if (d.image.startsWith("/media/")) {
        const [image] =
          await tx`select id from kitchen.media where id=${d.image.slice(7)}`;
        if (!image)
          throw new InputError("Choose an available photo from the library.");
      }
      const recipe = recipeInput.parse(readSelection(form));
      const parent = z.uuid().safeParse(data.workflowParent);
      const [linkedOrder] =
        parent.success && id !== null
          ? await tx<
              Order[]
            >`select id,status,lines from kitchen.orders where id=${parent.data} and deleted_at is null for update`
          : [];
      const menuId = await write(tx, section, id, version, {
        category: d.category,
        image: d.image,
        price_cents: d.price,
        published: d.published,
        copy: tx.json(d.copy),
      });
      for (const part of [...recipe].sort((a, b) => a.id - b.id))
        await activeIngredient(tx, part.id);
      await tx`delete from kitchen.recipe where menu_id=${menuId}`;
      if (recipe.length)
        await tx`insert into kitchen.recipe ${tx(recipe.map((p) => ({ menu_id: menuId, ingredient_id: p.id, qty: p.qty })))}`;
      const open =
        linkedOrder && ["Confirmed", "Preparing"].includes(linkedOrder.status);
      if (
        open &&
        recipe.length &&
        linkedOrder.lines.some(
          (line) => line.id === menuId && !line.recipe?.length,
        )
      ) {
        const lines = linkedOrder.lines.map((line) =>
          line.id === menuId && !line.recipe?.length
            ? { ...line, recipe }
            : line,
        );
        await tx`update kitchen.orders set lines=${tx.json(lines)},version=version+1 where id=${linkedOrder.id}`;
        await tx`insert into kitchen.order_events(order_id,actor,detail) values(${linkedOrder.id},${actor},${"Reserved ingredients for " + d.copy.en.name})`;
      }
      return;
    }
    if (section === "inventory") {
      const d = ingredientInput.parse(data);
      if (id !== null) {
        const [old] =
          await tx`select unit from kitchen.ingredients where id=${id} for update`;
        if (old && old.unit !== d.unit)
          throw new InputError(
            "Units are fixed after creation. Add a separate ingredient for another unit.",
          );
      }
      return write(tx, section, id, version, d);
    }
    const submissionId = id === null ? z.uuid().parse(data.submissionId) : null;
    if (submissionId) {
      await tx`select pg_advisory_xact_lock(hashtextextended(${submissionId},1))`;
      const [existing] =
        await tx`select id from ${tx("kitchen." + tableNames[section])} where submission_id=${submissionId}`;
      if (existing) return Number(existing.id);
    }
    if (section === "stocktakes") {
      const d = stockInput.parse(data);
      await activeIngredient(tx, d.ingredient_id);
      if (id !== null) {
        const [old] =
          await tx`select kind,ingredient_id from kitchen.stock_moves where id=${id} for update`;
        if (old?.kind === "Service")
          throw new InputError("Service usage is managed by its order.");
        if (old?.ingredient_id !== d.ingredient_id)
          throw new InputError("To change the ingredient, replace the entry.");
      }
      return write(tx, section, id, version, {
        ...d,
        actor,
        ...(submissionId ? { submission_id: submissionId } : {}),
      });
    }
    const d = ledgerInput.parse(data);
    let orderId = null;
    if (d.order_id) {
      const matches =
        await tx`select id from kitchen.orders where (id::text=${d.order_id} or upper('GD-'||left(id::text,8))=${d.order_id.toUpperCase()}) and (deleted_at is null or id=(select order_id from kitchen.ledger where id=${id} and deleted_at is null)) limit 2`;
      if (matches.length !== 1)
        throw new InputError(
          "Enter a matching order reference. Use its full ID if the reference matches multiple orders.",
        );
      orderId = String(matches[0].id);
    }
    if (d.direction === "Customer refund" && !orderId)
      throw new InputError("Link the refund to its customer order.");
    const ledgerId = await write(tx, "accounting", id, version, {
      ...(submissionId ? { submission_id: submissionId } : {}),
      is_refund: d.direction === "Customer refund",
      direction: d.direction === "Customer refund" ? "Expense" : d.direction,
      posted: d.posted,
      category: d.category,
      description: d.description,
      amount_cents: d.amount,
      order_id: orderId,
      actor,
    });
    if (id === null && orderId && d.direction !== "Expense") {
      await captureCustomerEmail(tx, orderId, {
        kind: d.direction === "Customer refund" ? "refund" : "payment",
        cents: d.amount,
        receipt: "GL-" + ledgerId,
      });
    }
    return ledgerId;
  });
}
export async function remove(
  section: Section,
  key: string,
  version: number,
  actor: string,
) {
  if (section === "orders")
    return removeOrder(z.uuid().parse(key), version, actor);
  const id = z.coerce.number().int().nonnegative().parse(key);
  return database().begin(async (tx) => {
    if (section === "inventory") {
      await activeIngredient(tx, id);
      const [usage] =
        await tx`select (exists(select 1 from kitchen.recipe where ingredient_id=${id})
        or exists(select 1 from kitchen.stock_balance where id=${id} and (reserved<>0 or on_hand<>0))) as used`;
      if (usage.used)
        throw new InputError(
          "Remove recipe links and resolve stock and reservations before deleting this ingredient.",
        );
    }
    if (section === "menu")
      await tx`delete from kitchen.recipe where menu_id=${id}`;
    const [record] =
      await tx`update ${tx("kitchen." + tableNames[section])} set deleted_at=now(),version=version+1 where id=${id} and version=${version}
      and deleted_at is null ${section === "stocktakes" ? tx`and kind<>'Service'` : tx``} returning id`;
    assertCurrent(record);
  });
}
