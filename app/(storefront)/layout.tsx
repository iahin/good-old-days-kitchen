import { connection } from "next/server";
import { LanguageProvider } from "@/lib/i18n";
import { CartProvider } from "@/lib/cart";
import { MenuProvider } from "@/components/MenuProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";
import { publicMenu } from "@/lib/kitchen/db";

export default async function Storefront({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const items = await publicMenu();
  return (
    <LanguageProvider>
      <MenuProvider
        prototype={process.env.KITCHEN_PROTOTYPE === "1"}
        items={items}
        tracked={Boolean(process.env.DATABASE_URL)}
      >
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloatingButton />
        </CartProvider>
      </MenuProvider>
    </LanguageProvider>
  );
}
