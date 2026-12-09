import { KitchenSetup } from "@/components/admin/KitchenSetup";
import Image from "next/image";
import Link from "next/link";
import { requireStaff } from "@/lib/kitchen/auth";
import { database } from "@/lib/kitchen/db";
import { eventDate, ref } from "@/lib/kitchen/model";
export default async function Overview() {
  await requireStaff();
  const sql = database();
  const [metrics, upcoming, recent, trend, popular] = await Promise.all([
    sql`select count(*) filter(where status='Inquiry') as inquiries,count(*) filter(where status in ('Preparing','Confirmed')) as scheduled,
 (select count(*) from kitchen.stock_balance where deleted_at is null and (available<0 or (target>0 and available<=reorder_level))) as low from kitchen.orders where deleted_at is null`,
    sql`select id,customer,event_date::text as date,status from kitchen.orders where deleted_at is null and status in ('Inquiry','Preparing','Confirmed') and event_date>=(now() at time zone 'Asia/Manila')::date order by event_date,created_at limit 5`,
    sql`select id,customer from kitchen.orders where deleted_at is null and status='Inquiry' order by created_at desc limit 4`,
    sql`with days as (select (now() at time zone 'Asia/Manila')::date - n as day from generate_series(0,6) n) select to_char(day,'Dy') as label,count(o.id)::integer as n from days left join kitchen.orders o on (o.created_at at time zone 'Asia/Manila')::date=day and o.deleted_at is null group by day order by day`,
    sql`select line->>'name' as name,sum((line->>'qty')::int) as qty from kitchen.orders o cross join lateral jsonb_array_elements(lines) line where deleted_at is null and status<>'Cancelled' and created_at>=now()-interval '30 days' group by line->>'name' order by qty desc,name limit 5`,
  ]);
  const m = metrics[0],
    max = Math.max(1, ...trend.map((d) => d.n));
  return (
    <>
      <div className="office-hero">
        <div>
          <p className="office-kicker">
            {new Date().toLocaleDateString("en-PH", {
              weekday: "long",
              month: "long",
              day: "numeric",
              timeZone: "Asia/Manila",
            })}
          </p>
          <h1>Kitchen overview</h1>

          <div className="overview-actions">
            <Link className="office-secondary" href="/admin/orders?view=board">
              Track orders
            </Link>
            <Link className="office-button" href="/admin/orders/new">
              + New order
            </Link>
          </div>
        </div>
        <div className="office-hero-photo">
          <Image
            src="/images/serving-hero.jpg"
            alt=""
            fill
            sizes="(min-width:800px) 30vw, 0px"
            className="object-cover"
          />
          {upcoming[0] && (
            <Link
              href={"/admin/orders/" + upcoming[0].id}
              className="next-service"
            >
              <small>Next service</small>
              <strong>{upcoming[0].customer}</strong>
              <span>{eventDate(upcoming[0].date)}</span>
            </Link>
          )}
        </div>
      </div>
      <section className="office-metrics" aria-label="Kitchen totals">
        {[
          ["Open inquiries", m.inquiries, "/admin/orders?filter=Inquiry"],
          ["Orders in service", m.scheduled, "/admin/orders?filter=In+service"],
          ["Ingredients to reorder", m.low, "/admin/inventory?filter=Reorder"],
        ].map(([label, value, url]) => (
          <Link key={label} href={url}>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>View records ↗</small>
          </Link>
        ))}
      </section>
      <KitchenSetup />
      <div className="office-dashboard">
        <section className="office-card office-list" data-panel="upcoming">
          <h2>Upcoming service</h2>
          {!upcoming.length && (
            <p>
              No upcoming service dates. Confirm an event date on an order to
              see it here.
            </p>
          )}
          {upcoming.map((o) => (
            <Link key={o.id} href={"/admin/orders/" + o.id}>
              <span>
                <strong>{o.customer}</strong>
                <small>{eventDate(o.date)}</small>
              </span>
              <span className="office-status">{o.status}</span>
            </Link>
          ))}
        </section>
        <section className="office-card office-list" data-panel="inquiries">
          <h2>Awaiting a reply</h2>
          {!recent.length && <p>New inquiries will appear here.</p>}
          {recent.map((o) => (
            <Link href={"/admin/orders/" + o.id} key={o.id}>
              <strong>{o.customer}</strong>
              <small>{ref(o.id)} →</small>
            </Link>
          ))}
        </section>
        <section className="office-card office-list" data-panel="activity">
          <h2>Order activity</h2>
          <p>Orders received in the past seven days</p>
          <div className="office-chart">
            {trend.map((day) => (
              <div key={day.label}>
                <strong>{day.n}</strong>
                <i style={{ height: Math.max(2, (day.n / max) * 75) }} />
                <small>{day.label}</small>
              </div>
            ))}
          </div>
        </section>
        <section className="office-card office-list" data-panel="dishes">
          <h2>Most requested dishes</h2>
          <p>Units requested over the past 30 days</p>
          {popular.map((d) => (
            <div className="office-row" key={d.name}>
              <strong>{d.name}</strong>
              <span>{Number(d.qty)} units</span>
            </div>
          ))}
          {!popular.length && <p>Dish totals appear with the first order.</p>}
        </section>
      </div>
    </>
  );
}
