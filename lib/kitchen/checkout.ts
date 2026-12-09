import "server-only";
import { z } from "zod";
import { database } from "./db";
import { ref } from "./model";

export async function customerCheckout(token: string) {
  if (!process.env.DATABASE_URL || !z.uuid().safeParse(token).success)
    return null;
  const [order] = await database()<
    {
      id: string;
      receipt: string | null;
      paid_at: Date | null;
      paid: string | null;
      due: string | null;
      sample: boolean;
      quote_cents: number | null;
      event_date: string | null;
      items: {
        id: number;
        name: string;
        qty: number;
        unit: number | null;
        image: string | null;
      }[];
    }[]
  >`select o.id, p.created_at as paid_at, o.quote_cents,o.event_date::text,c.receipt,c.paid,c.due,c.sample,
      (select jsonb_agg(jsonb_build_object('id',l->'id','name',l->>'name','qty',l->'qty','unit',l->'price_cents','image',m.image) order by position)
       from jsonb_array_elements(o.lines) with ordinality as lines(l,position)
       left join kitchen.menu m on m.id=(l->>'id')::int) items
      from kitchen.orders o join kitchen.demo_checkout c on c.id=o.id left join kitchen.demo_payments p on p.order_id=o.id where o.tracking_token=${token}`;
  if (!order) return null;
  return {
    token,
    reference: ref(order.id),
    quote: order.quote_cents,
    date: order.event_date,
    items: order.items,
    receipt: order.receipt,
    paidAt: order.paid_at?.toISOString() ?? null,
    paid: Number(order.paid),
    due: Number(order.due),
    sample: order.sample,
  };
}
