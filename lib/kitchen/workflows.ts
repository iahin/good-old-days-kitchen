import "server-only";
import { database } from "./db";

export async function paymentSummary(orderId: string) {
  const sql = database();
  const [order] = await sql`select o.customer,o.quote_cents,
    coalesce(sum(case when l.direction='Income' then l.amount_cents when l.is_refund then -l.amount_cents else 0 end),0) as received
    from kitchen.orders o left join kitchen.ledger l on l.order_id=o.id and l.deleted_at is null
    where o.id=${orderId} and o.deleted_at is null group by o.id`;
  if (!order) return null;
  const received = Number(order.received);
  return {
    customer: String(order.customer),
    received,
    balance:
      order.quote_cents === null ? null : Number(order.quote_cents) - received,
  };
}

export async function setupTasks() {
  const [row] = await database()`select
    (select count(*) from kitchen.menu m where published and deleted_at is null and not exists(select 1 from kitchen.recipe r where r.menu_id=m.id))::int as recipes,
    (select count(*) from kitchen.ingredients i where deleted_at is null and not exists(select 1 from kitchen.stock_moves s where s.ingredient_id=i.id and s.kind='Count' and s.deleted_at is null))::int as counts,
    (select count(*) from kitchen.ingredients where deleted_at is null and target=0)::int as targets`;
  return row;
}
