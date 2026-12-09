"use server";
import { z } from "zod";
import { inquiryInput } from "@/lib/kitchen/validation";
import { createOrder } from "@/lib/kitchen/orders";
import { clientBucket } from "@/lib/kitchen/auth";
import { database, allowAttempt, InputError } from "@/lib/kitchen/db";

export async function sendInquiry(input: unknown): Promise<{
  id?: string;
  tracking?: string;
  error?: "invalid" | "busy" | "unavailable";
}> {
  const parsed = inquiryInput
    .extend({ method: z.enum(["inquiry", "demo"]).default("inquiry") })
    .safeParse(input);
  if (!parsed.success) return { error: "invalid" };
  try {
    if (!(await allowAttempt("inquiry:" + (await clientBucket()), 30, 600)))
      return { error: "busy" };
    const { method, ...draft } = parsed.data;
    const id = await createOrder(
      { ...draft, status: "Inquiry", quote: null },
      "Website",
      "website",
      method,
    );
    const [order] =
      await database()`select tracking_token from kitchen.orders where id=${id} and deleted_at is null`;
    if (!order) return { error: "unavailable" };
    return { id, tracking: String(order.tracking_token) };
  } catch (error) {
    return { error: error instanceof InputError ? "invalid" : "unavailable" };
  }
}
