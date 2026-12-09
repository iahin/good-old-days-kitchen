"use client";

import { useLanguage } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site-data";

export function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section data-language-content className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
      <div data-reveal className="relative overflow-hidden rounded-3xl bg-maroon px-8 py-14 text-center sm:px-16">
        <div className="pointer-events-none absolute inset-0 bg-arch-pattern opacity-10" />
        <h2 className="relative font-display text-3xl font-semibold text-cream sm:text-4xl">
          {t.cta.title}
        </h2>
        <p className="relative mx-auto mt-3 max-w-md text-cream/80">{t.cta.subtitle}</p>
        <a
          href={whatsappLink(t.contact.inquiry)}
          target="_blank"
          rel="noopener noreferrer"
          className="relative mt-7 inline-flex items-center justify-center rounded-full bg-cream px-6 py-3 text-sm font-semibold text-maroon shadow-sm transition-colors hover:bg-amber-light"
        >
          {t.cta.button}
        </a>
      </div>
    </section>
  );
}
