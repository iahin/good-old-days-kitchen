"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { SITE } from "@/lib/site-data";
import { DISH_IMAGES } from "@/lib/dish-images";
import { CartIcon, XIcon, PlusIcon, MinusIcon } from "@/components/Icons";

export function CartWidget() {
  const { t } = useLanguage();
  const { items, totalCount, increment, decrement, clear } = useCart();
  const [open, setOpen] = useState(false);

  if (totalCount === 0 && !open) return null;

  const entries = Object.entries(items)
    .map(([indexStr, qty]) => ({ index: Number(indexStr), qty }))
    .filter(({ qty }) => qty > 0)
    .sort((a, b) => a.index - b.index);

  const whatsappHref = (() => {
    const lines = entries
      .map(({ index, qty }) => `- ${qty}x ${t.dishes.items[index]?.name ?? ""}`)
      .join("\n");
    const text = `${t.cart.messageGreeting}\n${lines}\n\n${t.cart.messageClosing}`;
    const phone = SITE.phoneLink.replace("tel:+", "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  })();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-5 z-40 flex items-center gap-2 rounded-full bg-amber px-4 py-3 text-sm font-semibold text-ink shadow-lg shadow-amber/30 transition-transform hover:scale-105"
      >
        <CartIcon className="h-5 w-5" />
        <span>{totalCount}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 sm:items-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-paper p-6 shadow-xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-semibold text-maroon">{t.cart.title}</h3>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft hover:bg-cream"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            {entries.length === 0 ? (
              <p className="mt-6 text-sm text-ink-soft">{t.cart.empty}</p>
            ) : (
              <>
                <ul className="mt-5 flex flex-col gap-4">
                  {entries.map(({ index, qty }) => {
                    const dish = t.dishes.items[index];
                    if (!dish) return null;
                    return (
                      <li key={index} className="flex items-center gap-3">
                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={DISH_IMAGES[index]}
                            alt={dish.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <p className="flex-1 text-sm font-semibold text-ink">{dish.name}</p>
                        <div className="flex items-center gap-1 rounded-full border border-line bg-cream/60 p-1">
                          <button
                            type="button"
                            onClick={() => decrement(index)}
                            aria-label={`Remove one ${dish.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full text-maroon hover:bg-paper"
                          >
                            <MinusIcon className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-5 text-center text-sm font-semibold text-ink">{qty}</span>
                          <button
                            type="button"
                            onClick={() => increment(index)}
                            aria-label={`Add one ${dish.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-full bg-maroon text-cream hover:bg-maroon-dark"
                          >
                            <PlusIcon className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={clear}
                    className="rounded-full border border-line px-4 py-3 text-sm font-semibold text-ink-soft transition-colors hover:bg-cream"
                  >
                    {t.cart.clearButton}
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      clear();
                      setOpen(false);
                    }}
                    className="flex flex-1 items-center justify-center rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-maroon-dark"
                  >
                    {t.cart.orderButton}
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
