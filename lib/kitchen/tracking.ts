import "server-only";
import { database } from "./db";
import { ref, type Status } from "./model";
import { z } from "zod";

export async function customerTracking(token: string) {
  if (!process.env.DATABASE_URL || !z.uuid().safeParse(token).success)
    return null;
  const [order] = await database()<
    {
      id: string;
      lines: { name: string; qty: number }[];
      status: Status;
      event_date: string | null;
      receipt: string | null;
      due: string | null;
      updates: { status: Status; at: string }[];
    }[]
  >`
 select o.id,(select jsonb_agg(jsonb_build_object('name',l->>'name','qty',l->'qty') order by pos) from jsonb_array_elements(o.lines) with ordinality as entries(l,pos)) lines,o.status,o.event_date::text,c.receipt,c.due,coalesce((
   select jsonb_agg(jsonb_build_object('status',e.status_after,'at',e.at) order by e.id)
   from kitchen.order_events e where e.order_id=o.id and e.status_after is not null
 ),'[]'::jsonb) as updates from kitchen.orders o join kitchen.demo_checkout c on c.id=o.id where tracking_token=${token} and deleted_at is null`;
  if (!order) return null;
  return {
    paymentLink:
      order.receipt || Number(order.due) > 0
        ? "/pay/" + token + (order.receipt ? "/receipt" : "")
        : null,
    hasReceipt: Boolean(order.receipt),
    lines: order.lines,
    reference: ref(order.id),
    status: order.status,
    date: order.event_date,
    updates: order.updates,
  };
}
