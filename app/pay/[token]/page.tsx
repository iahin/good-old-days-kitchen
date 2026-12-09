import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { customerCheckout } from "@/lib/kitchen/checkout";
import { LanguageProvider } from "@/lib/i18n";
import { DemoCheckout } from "@/components/DemoCheckout";
import "../checkout.css";

export const metadata: Metadata = {
  title: "Checkout | Good Old Days Kitchen",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};
export default async function PaymentPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const checkout = await customerCheckout(token);
  if (!checkout) notFound();
  if (checkout.receipt) redirect("/pay/" + token + "/receipt");
  return (
    <LanguageProvider>
      <DemoCheckout checkout={checkout} />
    </LanguageProvider>
  );
}
