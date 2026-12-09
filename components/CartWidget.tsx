"use client";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { CartIcon } from "./Icons";
export function CartWidget() {
  const { t } = useLanguage(),
    { totalCount } = useCart();
  return (
    <Link
      href="/order"
      aria-label={[t.cart.viewOrder, totalCount].join(", ")}
      className="order-launcher inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-maroon px-3 py-2 text-xs font-semibold text-cream shadow-sm sm:gap-2 sm:text-sm"
    >
      <CartIcon className="h-5 w-5" />
      <span>{t.cart.viewOrder}</span>
      <span
        key={totalCount}
        className="quantity-value grid min-w-6 place-items-center rounded-full bg-paper px-1.5 text-maroon tabular-nums"
      >
        {totalCount}
      </span>
    </Link>
  );
}
