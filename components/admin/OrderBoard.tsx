import Link from "next/link";
import { database } from "@/lib/kitchen/db";
import { eventDate, ref, statuses, type Status } from "@/lib/kitchen/model";
import { advanceOnBoard } from "@/app/admin/actions";
import { ActionForm } from "./ActionForm";
import { RegisterControls } from "./RegisterControls";
const step: Partial<Record<Status, string>> = {
  Inquiry: "Confirm order",
  Confirmed: "Start preparation",
  Preparing: "Complete order",
};
export async function OrderBoard({
  query,
  filter,
}: {
  query: string;
  filter: string;
}) {
  const sql = database();
  const rows =
    await sql`with queue as(select o.id,customer,status,version,event_date::text as service,created_at, jsonb_array_length(lines) as dishes,
 row_number() over(partition by status order by event_date nulls last,created_at,id) as position,count(*) over(partition by status) as total
 from kitchen.orders o where deleted_at is null and strpos(lower(concat_ws(' ',customer,contact,'GD-'||left(id::text,8))),lower(${query}))>0)
 select * from queue where position<=8 order by position`;
  const stages = statuses.filter(
    (s) =>
      !filter ||
      s === filter ||
      (filter === "In service" && (s === "Confirmed" || s === "Preparing")),
  );
  return (
    <RegisterControls
      title="Orders"
      section="orders"
      query={query}
      filter={filter}
      options={[...statuses, "In service"]}
      columns={[]}
    >
      <div className="order-board">
        {stages.map((status) => {
          const cards = rows.filter((o) => o.status === status),
            total = Number(cards[0]?.total ?? 0);
          return (
            <section key={status} className="board-lane" data-stage={status}>
              <header>
                <i />
                <h2>{status}</h2>
                <span>{total}</span>
              </header>
              {cards.map((o) => (
                <article className="board-card" key={o.id}>
                  <Link href={"/admin/orders/" + o.id}>
                    <small>{ref(o.id)}</small>
                    <strong>{o.customer}</strong>
                    <span>
                      {eventDate(o.service)} · {o.dishes}{" "}
                      {o.dishes === 1 ? "dish" : "dishes"}
                    </span>
                  </Link>
                  {step[status] && (
                    <ActionForm
                      action={advanceOnBoard.bind(null, o.id, o.version)}
                      label={step[status]!}
                    />
                  )}
                </article>
              ))}
              {!total && <p>No orders in this stage.</p>}
              {total > cards.length && (
                <Link
                  className="office-text"
                  href={
                    "/admin/orders?" +
                    new URLSearchParams({ filter: status, q: query })
                  }
                >
                  View all {total} orders
                </Link>
              )}
            </section>
          );
        })}
      </div>
    </RegisterControls>
  );
}
