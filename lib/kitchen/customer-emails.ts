import "server-only";
import { z } from "zod";
import type { Transaction } from "./db";
import { eventDate, price, ref, type Order, type Status } from "./model";

const updates: Record<Status, [string, string]> = {
  Inquiry: [
    "Inquiry received",
    "We've received your request. Our kitchen will review the dishes and get in touch about availability.",
  ],
  Confirmed: ["Order confirmed", "Your catering order is confirmed."],
  Preparing: [
    "Your order is in preparation",
    "Our kitchen has started preparing your dishes.",
  ],
  Completed: [
    "Order completed",
    "Your order is complete. Thank you for choosing Good Old Days Kitchen.",
  ],
  Cancelled: [
    "Order cancelled",
    "Your order has been cancelled. Please contact the kitchen if you have questions.",
  ],
};

type Notice =
  | { kind: "status"; status: Status }
  | { kind: "quote" }
  | { kind: "payment" | "refund" | "demo"; cents: number; receipt: string };

export async function captureCustomerEmail(
  tx: Transaction,
  orderId: string,
  notice: Notice,
) {
  const [order] = await tx<
    Order[]
  >`select id,customer,contact,lines,event_date::text,quote_cents
    from kitchen.orders where id=${orderId}`;
  if (!order || !z.email().safeParse(order.contact).success) return;

  let title: string;
  let content: string;
  if (notice.kind === "status" || notice.kind === "quote") {
    [title, content] =
      notice.kind === "quote"
        ? [
            "Your catering quote",
            "Your quote is ready. You can review your order on its tracking page.",
          ]
        : updates[notice.status];
    content +=
      "\n\n" + order.lines.map((l) => l.qty + " × " + l.name).join("\n");
    if (order.event_date)
      content += "\nService date: " + eventDate(order.event_date);
    if (order.quote_cents !== null)
      content += "\nQuoted total: " + price(order.quote_cents);
  } else {
    title = {
      payment: "Payment receipt",
      refund: "Refund receipt",
      demo: "Demo payment receipt",
    }[notice.kind];
    const amount = price(notice.cents);
    content =
      notice.kind === "demo"
        ? "Your test payment of " +
          amount +
          " was approved. No money was charged."
        : notice.kind === "refund"
          ? "We recorded a refund of " + amount + " for your order."
          : "We received your payment of " + amount + " for your order.";
    content += "\nReceipt: " + notice.receipt;
  }
  const subject = title + " · " + ref(orderId);
  const body =
    "Hi " + order.customer + ",\n\n" + content + "\n\nGood Old Days Kitchen";
  await tx`insert into kitchen.email_previews(order_id,recipient,subject,body)
    values(${orderId},${order.contact},${subject},${body})`;
}
