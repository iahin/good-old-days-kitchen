"use client";

import Image from "next/image";
import { useCart } from "@/lib/cart";
import { QuantityControl } from "@/components/QuantityControl";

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
  priceLabel,
  index = 0,
}: {
  name: string;
  desc: string;
  tag: string;
  image?: string;
  priceLabel: string;
  index?: number;
}) {
  const gradient = PATTERNS[index % PATTERNS.length];
  const { quantity } = useCart();
  const qty = quantity(index);

  return (
    <div data-selected={qty > 0} className="dish-card flex flex-col overflow-hidden rounded-2xl border border-line bg-paper">
      <div className={`relative flex aspect-[4/3] overflow-hidden items-center justify-center bg-gradient-to-br ${gradient}`}>
        {image ? (
          <Image
            src={image}
            unoptimized={image.startsWith("https://")}
            alt={name}
            fill
            sizes="(min-width: 1280px) 18rem, (min-width: 1024px) 25vw, 50vw"
            className="dish-photo object-cover"
          />
        ) : (
          <svg viewBox="0 0 24 24" className="h-10 w-10 text-cream/85" fill="none" stroke="currentColor" strokeWidth={1.4}>
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4v3M12 17v3M4 12h3M17 12h3" strokeOpacity={0.5} />
          </svg>
        )}
        <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-maroon">
          {tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-2.5 sm:p-5">
        <h3 className="font-display text-base leading-tight sm:text-xl font-semibold text-ink">{name}</h3>
        <p className="mt-1 text-xs leading-relaxed sm:text-sm text-ink-soft">{desc}</p>

        <div className="mt-auto flex flex-wrap items-center justify-end gap-2 pt-4">
          <span className="mr-auto text-xs font-medium text-ink-soft">{priceLabel}</span>
          <QuantityControl index={index} name={name} />
        </div>
      </div>
    </div>
  );
}
