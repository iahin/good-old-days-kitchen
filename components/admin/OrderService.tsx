import Image from "next/image";
import { OfficeIcon } from "./OfficeIcon";
import Link from "next/link";
import { advance } from "@/app/admin/actions";
import { database } from "@/lib/kitchen/db";
import { eventDate, ref, type Order, type Status } from "@/lib/kitchen/model";
import { ActionForm } from "./ActionForm";
import { TrackingLink } from "./TrackingLink";
import { OrderPayments } from "./OrderPayments";

const actionLabel = {
  Inquiry: "Confirm order",
  Confirmed: "Start preparation",
  Preparing: "Complete order",
} as const;
export async function OrderService({
  order,
  reached,
}: {
  order: Order;
  reached: Status[];
}) {
  const sql = database();
  const [ingredients, recipes, dishes] = await Promise.all([
    sql`select b.id,b.name,b.unit,b.available from kitchen.stock_balance b where b.id in (
      select ingredient_id from kitchen.recipe where menu_id in ${sql(order.lines.map((line) => line.id))}
      union select (r->>'id')::int from kitchen.orders o cross join lateral jsonb_array_elements(o.lines) l cross join lateral jsonb_array_elements(l->'recipe') r where o.id=${order.id})`,
    sql`select r.menu_id,r.ingredient_id,r.qty from kitchen.recipe r where r.menu_id in ${sql(order.lines.map((line) => line.id))}`,
    sql`select id,image,deleted_at from kitchen.menu where id in ${sql(order.lines.map((line) => line.id))}`,
  ]);
  const needed = new Map<number, number>();
  const missing = [];
  for (const line of order.lines) {
    const parts =
      line.recipe?.length || order.status !== "Inquiry"
        ? (line.recipe ?? [])
        : recipes
            .filter((r) => r.menu_id === line.id)
            .map((r) => ({ id: r.ingredient_id, qty: Number(r.qty) }));
    if (!parts.length) missing.push(line);
    for (const part of parts)
      needed.set(
        part.id,
        (needed.get(part.id) ?? 0) + Math.round(part.qty * 1000) * line.qty,
      );
  }
  const active = order.status === "Confirmed" || order.status === "Preparing";
  const next =
    order.status in actionLabel
      ? actionLabel[order.status as keyof typeof actionLabel]
      : null;
  const contact = order.contact.trim();
  const href = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)
    ? "mailto:" + encodeURIComponent(contact)
    : /^[+\d()\s-]+$/.test(contact)
      ? "tel:" + contact.replace(/[^+\d]/g, "")
      : null;
  return (
    <div className="service-sheet">
      <header className="ticket-masthead">
        <div className="ticket-id">
          <span>{ref(order.id)}</span>
          <span className="ticket-stage" data-stage={order.status}>
            <i />
            {order.status}
          </span>
        </div>
        <div className="ticket-title">
          <h1>{order.customer}</h1>
          {next && (
            <ActionForm
              action={advance.bind(null, order.id, order.version)}
              label={next}
            />
          )}
        </div>
      </header>
      <div className="ticket-layout">
        <div className="ticket-main">
          <section className="ticket-order">
            <div className="ticket-facts">
              <dl>
                <dt>Service date</dt>
                <dd>{eventDate(order.event_date)}</dd>
              </dl>
              <dl>
                <dt>Contact</dt>
                <dd>{href ? <a href={href}>{contact}</a> : contact}</dd>
              </dl>
              <dl>
                <dt>Order source</dt>
                <dd>
                  {order.source === "website"
                    ? "Website inquiry"
                    : "Staff order"}
                </dd>
              </dl>
            </div>
            <div className="ticket-section-title">
              <h2>Order items</h2>
              <span>
                {order.lines.length}{" "}
                {order.lines.length === 1 ? "dish" : "dishes"}
              </span>
            </div>
            <ul className="ticket-lines">
              {order.lines.map((line) => {
                const photo = dishes.find((d) => d.id === line.id)?.image;
                return (
                  <li key={line.id}>
                    <span className="ticket-thumb">
                      {photo ? (
                        <Image
                          src={photo}
                          unoptimized={photo.startsWith("https://")}
                          width={80}
                          height={80}
                          alt=""
                        />
                      ) : (
                        <OfficeIcon name="menu" />
                      )}
                    </span>
                    <strong>{line.name}</strong>
                    <span className="ticket-qty">
                      <span aria-label="Quantity">&times;</span> {line.qty}
                    </span>
                  </li>
                );
              })}
            </ul>
            {order.notes && (
              <aside className="ticket-note">
                <OfficeIcon name="note" />
                <div>
                  <h3>Order notes</h3>
                  <p>{order.notes}</p>
                </div>
              </aside>
            )}
          </section>
          {order.status !== "Cancelled" && (
            <section className="ticket-ingredients">
              <h2>
                {order.status === "Completed"
                  ? "Ingredients used"
                  : active
                    ? "Ingredients reserved"
                    : "Ingredients needed"}
              </h2>
              {missing.map((line) => (
                <div className="ingredient-line" key={line.id}>
                  <span>{line.name}</span>
                  {order.status === "Completed" ? (
                    "No recorded ingredient usage"
                  ) : !dishes.some((d) => d.id === line.id && !d.deleted_at) ? (
                    "Dish archived"
                  ) : (
                    <Link
                      href={"/admin/menu/" + line.id + "?order=" + order.id}
                    >
                      Check recipe
                    </Link>
                  )}
                </div>
              ))}
              {ingredients
                .filter((i) => needed.has(i.id))
                .map((i) => {
                  const qty = needed.get(i.id)! / 1000;
                  const short = active
                    ? Math.max(0, -Number(i.available))
                    : Math.max(0, qty - Number(i.available));
                  return (
                    <div className="workflow-row" key={i.id}>
                      <span>
                        {i.name}
                        <small>
                          {qty} {i.unit}
                        </small>
                      </span>
                      {short > 0 && order.status !== "Completed" && (
                        <Link href={"/admin/inventory/" + i.id}>
                          Short by {Number(short.toFixed(3))} {i.unit} →
                        </Link>
                      )}
                    </div>
                  );
                })}
            </section>
          )}
        </div>
        <aside className="ticket-side">
          <OrderPayments order={order} />
          <TrackingLink
            token={order.tracking_token}
            status={order.status}
            reached={reached}
          />
        </aside>
      </div>
    </div>
  );
}
