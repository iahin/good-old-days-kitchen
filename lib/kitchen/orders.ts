import "server-only";
import { captureCustomerEmail } from "./customer-emails";
import { withRecipes, recordUsage } from "./stock";
import { createHash } from "node:crypto";
import type { z } from "zod";
import type { orderInput } from "./validation";
import type { Line, MenuItem, Order } from "./model";
import { database, InputError, type Transaction } from "./db";

type Draft = z.infer<typeof orderInput>;
async function snapshot(
  tx: Transaction,
  items: Draft["items"],
  previous: Line[] = [],
) {
  const dishes = await tx<
    MenuItem[]
  >`select id,copy,price_cents from kitchen.menu where id in ${tx(items.map((l) => l.id))}
    and published and deleted_at is null for share`;
  return items.map(({ id, qty }) => {
    const old = previous.find((line) => line.id === id);
    if (old) return { ...old, qty };
    const dish = dishes.find((item) => item.id === id);
    if (!dish)
      throw new InputError(
        "A selected dish is unavailable. Refresh the menu and try again.",
      );
    return { id, qty, name: dish.copy.en.name, price_cents: dish.price_cents };
  });
}
export async function createOrder(
  draft: Draft,
  actor: string,
  source: "staff" | "website",
  method: "inquiry" | "demo" = "inquiry",
) {
  const hash = createHash("sha256")
    .update(
      JSON.stringify({
        ...draft,
        source,
        ...(method === "demo" ? { method } : {}),
      }),
    )
    .digest("hex");
  return database().begin(async (tx) => {
    // Serialize retries before checking the request key or taking menu snapshots.
    await tx`select pg_advisory_xact_lock(hashtextextended(${draft.requestId},0))`;
    const [existing] =
      await tx`select id,request_hash from kitchen.orders where request_id=${draft.requestId}`;
    if (existing) {
      if (existing.request_hash !== hash)
        throw new InputError(
          "This request was already saved with different details. Start a new inquiry.",
        );
      return String(existing.id);
    }
    const lines = await withRecipes(
      tx,
      await snapshot(tx, draft.items),
      draft.status,
    );
    const [order] =
      await tx`insert into kitchen.orders(request_id,request_hash,customer,contact,event_date,notes,source,status,lines,quote_cents,checkout_method)
      values(${draft.requestId},${hash},${draft.customer},${draft.contact},${draft.eventDate},${draft.notes},${source},${draft.status},${tx.json(lines)},${draft.quote},${method}) returning id`;
    if (draft.status === "Completed")
      await recordUsage(tx, order.id, [], lines, actor);
    await tx`select pg_advisory_xact_lock(1736028043)`;
    await tx`insert into kitchen.order_events(order_id,actor,status_after,detail) values(${order.id},${actor},${draft.status},${"Created · " + draft.status})`;
    await captureCustomerEmail(tx, order.id, {
      kind: "status",
      status: draft.status,
    });
    return String(order.id);
  });
}
export async function editOrder(
  id: string,
  version: number,
  draft: Draft,
  actor: string,
) {
  return database().begin(async (tx) => {
    const [order] = await tx<
      Order[]
    >`select * from kitchen.orders where id=${id} and deleted_at is null for update`;
    if (!order || order.version !== version)
      throw new InputError("This order changed. Reload before editing.");
    const lines = await withRecipes(
      tx,
      await snapshot(tx, draft.items, order.lines),
      draft.status,
      order.status === "Completed",
    );
    await recordUsage(
      tx,
      id,
      order.status === "Completed" ? order.lines : [],
      draft.status === "Completed" ? lines : [],
      actor,
    );
    await tx`update kitchen.orders set customer=${draft.customer},contact=${draft.contact},event_date=${draft.eventDate},
      notes=${draft.notes},status=${draft.status},quote_cents=${draft.quote},lines=${tx.json(lines)},version=version+1 where id=${id}`;
    const detail =
      order.status === draft.status
        ? "Updated order details"
        : order.status + " → " + draft.status;
    if (order.status !== draft.status)
      await tx`select pg_advisory_xact_lock(1736028043)`;
    await tx`insert into kitchen.order_events(order_id,actor,status_after,detail) values(${id},${actor},${draft.status === order.status ? null : draft.status},${detail})`;
    if (order.status !== draft.status)
      await captureCustomerEmail(tx, id, {
        kind: "status",
        status: draft.status,
      });
    else if (
      draft.quote !== null &&
      order.quote_cents !== draft.quote &&
      draft.status !== "Cancelled"
    )
      await captureCustomerEmail(tx, id, { kind: "quote" });
  });
}
export async function removeOrder(id: string, version: number, actor: string) {
  return database().begin(async (tx) => {
    const updated =
      await tx`update kitchen.orders set deleted_at=now(),version=version+1 where id=${id} and version=${version} and deleted_at is null returning id`;
    if (!updated.length)
      throw new InputError("This order changed. Reload before deleting.");
    await tx`select pg_advisory_xact_lock(1736028043)`;
    await tx`insert into kitchen.order_events(order_id,actor,detail) values(${id},${actor},'Deleted order')`;
  });
}

export async function advanceOrder(id: string, version: number, actor: string) {
  const [order] = await database()<
    Order[]
  >`select *,event_date::text as event_date from kitchen.orders where id=${id} and deleted_at is null`;
  if (!order || order.version !== version)
    throw new InputError("This order changed. Reload before continuing.");
  const next = {
    Inquiry: "Confirmed",
    Confirmed: "Preparing",
    Preparing: "Completed",
  } as const;
  if (!(order.status in next))
    throw new InputError("This order has already left service.");
  await editOrder(
    id,
    version,
    {
      requestId: id,
      customer: order.customer,
      contact: order.contact,
      eventDate: order.event_date,
      notes: order.notes,
      quote: order.quote_cents,
      status: next[order.status as keyof typeof next],
      items: order.lines.map(({ id, qty }) => ({ id, qty })),
    },
    actor,
  );
}
