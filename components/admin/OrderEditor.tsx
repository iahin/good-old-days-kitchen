import { randomUUID } from "node:crypto";
import { notFound } from "next/navigation";
import { database } from "@/lib/kitchen/db";
import {
  ref,
  statuses,
  type Order,
  type OrderEvent,
} from "@/lib/kitchen/model";
import { EmailPreviews } from "./EmailPreviews";
import { OrderNotesField } from "../OrderNotesField";
import { OrderService } from "./OrderService";
import { LinesEditor } from "./LinesEditor";
import { Field, Group, Select } from "./RecordFields";
import { Editor } from "./Editor";
export async function OrderEditor({ id }: { id: string | null }) {
  const sql = database();
  const [orders, active, events] = await Promise.all([
    id
      ? sql<
          Order[]
        >`select *,event_date::text as event_date from kitchen.orders where id=${id} and deleted_at is null`
      : [],
    sql<
      { id: number; name: string }[]
    >`select id,copy->'en'->>'name' as name from kitchen.menu where published and deleted_at is null order by name`,
    id
      ? sql<
          OrderEvent[]
        >`select actor,detail,at,status_after from kitchen.order_events where order_id=${id} order by id desc`
      : [],
  ]);
  const o = orders[0];
  if (id && !o) notFound();
  const options = [
    ...active,
    ...(o?.lines ?? [])
      .filter((l) => !active.some((d) => d.id === l.id))
      .map((l) => ({ id: l.id, name: l.name + " (archived)" })),
  ];
  return (
    <>
      <Editor
        overview={
          o ? (
            <OrderService
              order={o}
              reached={events.flatMap((event) =>
                event.status_after ? [event.status_after] : [],
              )}
            />
          ) : undefined
        }
        section="orders"
        id={id}
        title={o ? ref(o.id) : undefined}
        version={o?.version}
      >
        <input type="hidden" name="requestId" value={id ?? randomUUID()} />
        <Group title="Customer & service">
          <Field
            label="Customer name"
            name="customer"
            required
            value={o?.customer}
          />
          <Field
            label="Phone or email"
            name="contact"
            required
            value={o?.contact}
          />
          <Field
            label="Event date"
            name="eventDate"
            type="date"
            value={o?.event_date ?? ""}
          />
          <Select
            label="Status"
            name="status"
            value={o?.status ?? "Inquiry"}
            options={statuses}
          />
          <Field
            label="Quoted total (PHP)"
            type="number"
            min="0"
            step=".01"
            name="quote"
            value={o?.quote_cents == null ? "" : o.quote_cents / 100}
          />
        </Group>
        <LinesEditor name="items" initial={o?.lines} options={options} />
        <section className="office-group">
          <OrderNotesField
            label="Order notes (optional)"
            hint="Add dietary requests, packing instructions, or pickup details for the kitchen."
            initial={o?.notes}
          />
        </section>
      </Editor>
      {o && <EmailPreviews order={o} />}
      {!!events.length && (
        <section className="office-card office-history">
          <h2>Order history</h2>
          <ol className="ticket-history">
            {events.map((e, i) => (
              <li key={i}>
                <strong>{e.detail}</strong>
                <small>
                  {new Date(e.at).toLocaleString("en-PH", {
                    timeZone: "Asia/Manila",
                  })}{" "}
                  · {e.actor}
                </small>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
