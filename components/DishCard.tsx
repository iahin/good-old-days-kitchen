"use client";

import Image, { type StaticImageData } from "next/image";
import { useCart } from "@/lib/cart";
import { MinusIcon, PlusIcon } from "@/components/Icons";

const PATTERNS = [
  "from-maroon to-amber",
  "from-amber to-maroon-dark",
  "from-maroon-dark to-amber-light",
  "from-amber-light to-maroon",
];

export function DishCard({
  name,
  desc,
  tag,
  image,
  index = 0,
}: {
  name: string;
  desc: string;
  tag: string;
  image?: StaticImageData;
  index?: number;
}) {
  const gradient = PATTERNS[index % PATTERNS.length];
  const { quantity, increment, decrement } = useCart();
  const qty = quantity(index);

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper">
      <div className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${gradient}`}>
        {image ? (
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-cream/85" fill="none" stroke="currentColor" strokeWidth={1.4}>
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4v3M12 17v3M4 12h3M17 12h3" strokeOpacity={0.5} />
          </svg>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-maroon">
          {tag}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-semibold text-ink">{name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{desc}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1 rounded-full border border-line bg-cream/60 p-1">
            <button
              type="button"
              onClick={() => decrement(index)}
              disabled={qty === 0}
              aria-label={`Remove one ${name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-maroon transition-colors hover:bg-paper disabled:opacity-30"
            >
              <MinusIcon className="h-3.5 w-3.5" />
            </button>
            <span className="w-5 text-center text-sm font-semibold text-ink">{qty}</span>
            <button
              type="button"
              onClick={() => increment(index)}
              aria-label={`Add one ${name}`}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-maroon text-cream transition-colors hover:bg-maroon-dark"
            >
              <PlusIcon className="h-3.5 w-3.5" />
            </button>
          </div>
          {qty > 0 && <span className="text-xs font-semibold text-amber">{qty} in order</span>}
        </div>
      </div>
    </div>
  );
}
