"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();

  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-amber bg-paper text-maroon shadow-sm">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8}>
          <path d="M4 12 12 5l8 7" />
          <path d="M6 11v8h12v-8" />
          <path d="M10 19v-4h4v4" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className="block font-display text-lg font-semibold tracking-tight text-maroon">
            {t.brand.name}
          </span>
          <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-amber">
            {t.brand.subtitle}
          </span>
        </span>
      )}
    </Link>
  );
}
