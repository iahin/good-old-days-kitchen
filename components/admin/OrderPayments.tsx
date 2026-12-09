import Link from "next/link";
import { database } from "@/lib/kitchen/db";
import { eventDate, price, type Order } from "@/lib/kitchen/model";
import { paymentSummary } from "@/lib/kitchen/workflows";

export async function OrderPayments({ order }: { order: Order }) {
  const [summary, entries] = await Promise.all([
    paymentSummary(order.id),
    database()`select id,description,amount_cents,posted::text as date,direction,is_refund from kitchen.ledger
      where order_id=${order.id} and deleted_at is null order by posted desc,id desc limit 10`,
  ]);
  if (!summary) return null;
  const { balance, received } = summary;
  return (
    <section
      className="office-group order-payments"
      aria-label="Order payments"
    >
      <h2>Order payments</h2>
      <dl className="payment-breakdown">
        <div className="payment-balance">
          <dt>
            {balance !== null && balance < 0
              ? "Customer credit"
              : "Balance due"}
          </dt>
          <dd>
            {balance === null ? "Awaiting quote" : price(Math.abs(balance))}
          </dd>
        </div>
        <div>
          <dt>Quoted total</dt>
          <dd>
            {order.quote_cents === null
              ? "Awaiting quote"
              : price(order.quote_cents)}
          </dd>
        </div>
        <div>
          <dt>Net received</dt>
          <dd>{price(received)}</dd>
        </div>
      </dl>
      <Link
        className="office-secondary record-payment"
        href={"/admin/accounting/new?order=" + order.id}
      >
        Record payment
      </Link>
      {entries.map((e) => (
        <Link
          className="workflow-row"
          key={e.id}
          href={"/admin/accounting/" + e.id + "?order=" + order.id}
        >
          <span>
            {e.description}
            <small>
              {eventDate(e.date)} ·{" "}
              {e.is_refund ? "Customer refund" : e.direction}
            </small>
          </span>
          <strong>{price(Number(e.amount_cents))}</strong>
        </Link>
      ))}
      {entries.length === 10 && (
        <Link className="office-back" href={"/admin/accounting?q=" + order.id}>
          All transactions for this order
        </Link>
      )}
    </section>
  );
}
