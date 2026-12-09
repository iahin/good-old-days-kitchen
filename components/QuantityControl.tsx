"use client";

import { useRef } from "react";
import { MinusIcon, PlusIcon } from "@/components/Icons";
import { useCart } from "@/lib/cart";
import { useLanguage } from "@/lib/i18n";

export function QuantityControl({ index, name }: { index: number; name: string }) {
  const { quantity, increment, decrement } = useCart();
  const { t } = useLanguage();
  const count = quantity(index);
  const addButton = useRef<HTMLButtonElement>(null);

  return (
    <div className="quantity-control" data-expanded={count > 0}>
      <div className="quantity-details" inert={count === 0} aria-hidden={count === 0}>
        <button
          type="button"
          onClick={() => {
            if (count === 1) addButton.current?.focus({ preventScroll: true });
            decrement(index);
          }}
          disabled={count === 0}
          aria-label={t.cart.remove.replace("{dish}", () => name)}
        >
          <MinusIcon className="size-4" />
        </button>
        <span key={count} className="quantity-value text-center text-sm font-semibold tabular-nums">{count}</span>
      </div>
      <button
        ref={addButton}
        type="button"
        onClick={() => increment(index)}
        aria-label={t.cart.add.replace("{dish}", () => name)}
      >
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}
