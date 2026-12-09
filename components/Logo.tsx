"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import logo from "@/public/images/logo.png";

export function Logo({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();

  return (
    <Link href="/" aria-label={t.brand.name} className="group flex items-center gap-2.5">
      <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full shadow-sm">
        <Image src={logo} alt="" className="object-cover" fill sizes="40px" />
      </span>
      {!compact && (
        <span className="brand-wordmark leading-tight">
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
