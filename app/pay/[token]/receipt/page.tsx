import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { customerCheckout } from "@/lib/kitchen/checkout";
import { LanguageProvider } from "@/lib/i18n";
import { PaymentReceipt } from "@/components/PaymentReceipt";
import "../../checkout.css";
export const metadata: Metadata = {
  title: "Payment receipt | Good Old Days Kitchen",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
export default async function ReceiptPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const order = await customerCheckout(token);
  if (!order) notFound();
  if (!order.receipt || !order.paidAt) redirect("/pay/" + token);
  return (
    <LanguageProvider>
      <PaymentReceipt
        token={token}
        reference={order.reference}
        receipt={order.receipt}
        amount={order.paid}
        at={order.paidAt}
      />
    </LanguageProvider>
  );
}
