import Link from "next/link";
import { database } from "@/lib/kitchen/db";
import { price, type Order } from "@/lib/kitchen/model";

export async function EmailPreviews({ order }: { order: Order }) {
  const sql = database();
  const [messages, [payment]] = await Promise.all([
    sql`select id,recipient,subject,body,created_at from kitchen.email_previews where order_id=${order.id} order by id desc`,
    sql`select amount_cents,receipt from kitchen.demo_payments where order_id=${order.id}`,
  ]);
  return (
    <section className="office-card office-history email-previews">
      <h2>Customer email previews</h2>
      <p>Test delivery only. Open a message to review the customer copy.</p>
      {payment && (
        <p>
          <strong>
            Demo payment approved · {price(Number(payment.amount_cents))}
          </strong>
          <br />
          Receipt {payment.receipt}
        </p>
      )}
      {messages.map((message) => (
        <details key={message.id}>
          <summary>
            <strong>{message.subject}</strong>
            <small>
              {new Date(message.created_at).toLocaleString("en-PH", {
                timeZone: "Asia/Manila",
              })}
            </small>
          </summary>
          <p>To {message.recipient}</p>
          <div className="email-copy">{message.body}</div>
          <Link
            className="office-secondary"
            href={"/track/" + order.tracking_token}
          >
            Track order
          </Link>
        </details>
      ))}
      {!messages.length && (
        <p>
          New order updates and receipts appear here when the order contact is
          an email address.
        </p>
      )}
    </section>
  );
}
