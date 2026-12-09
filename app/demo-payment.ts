"use server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { captureCustomerEmail } from "@/lib/kitchen/customer-emails";
import { database } from "@/lib/kitchen/db";

export async function payDemo(token: string, expectedCents: number) {
  if (
    !z.uuid().safeParse(token).success ||
    !Number.isSafeInteger(expectedCents) ||
    expectedCents <= 0
  )
    return false;
  const orderId = await database().begin(async (tx) => {
    const [order] =
      await tx`select id from kitchen.orders where tracking_token=${token} and deleted_at is null for update`;
    if (!order) return null;
    const [checkout] =
      await tx`select receipt,due from kitchen.demo_checkout where id=${order.id}`;
    if (checkout?.receipt) return String(order.id);
    if (!checkout || Number(checkout.due) !== expectedCents) return null;
    const [payment] =
      await tx`insert into kitchen.demo_payments(order_id,amount_cents) values(${order.id},${expectedCents}) returning receipt`;
    await captureCustomerEmail(tx, order.id, {
      kind: "demo",
      cents: expectedCents,
      receipt: payment.receipt,
    });
    return String(order.id);
  });
  if (!orderId) return false;
  revalidatePath("/pay/" + token);
  revalidatePath("/track/" + token);
  revalidatePath("/admin/orders/" + orderId);
  return true;
}
