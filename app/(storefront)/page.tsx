"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import heroPhoto from "@/public/images/serving-hero.jpg";
import { whatsappLink } from "@/lib/site-data";
import { DishMenu } from "@/components/DishMenu";
import { TrayIcon, BoxIcon, PartyIcon, FamilyIcon } from "@/components/Icons";

const TRUST_ICONS = [TrayIcon, BoxIcon, PartyIcon, FamilyIcon];

export default function Home() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section data-language-content className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-arch-pattern opacity-40" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-9 px-5 py-12 sm:gap-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-20">
          <div className="hero-copy mx-auto max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center rounded-full border border-amber/40 bg-paper px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber">
              {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-tight text-maroon sm:text-5xl lg:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mt-5 font-display text-xl italic text-ink">
              &ldquo;{t.hero.quote}&rdquo;
            </p>
            <p className="mt-5 text-balance leading-relaxed text-ink-soft">
              {t.hero.body}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <Link
                href="/menu"
                className="w-full rounded-full bg-maroon px-6 py-3 text-center text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-maroon-dark sm:w-auto"
              >
                {t.hero.ctaMenu}
              </Link>
              <a
                href={whatsappLink(t.contact.inquiry)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-maroon/30 bg-paper px-6 py-3 text-center text-sm font-semibold text-maroon transition-colors hover:bg-cream sm:w-auto"
              >
                {t.hero.ctaWhatsapp}
              </a>
            </div>
          </div>

          <div className="hero-photo relative mx-auto w-full max-w-3xl rounded-3xl border border-line bg-paper p-1.5 shadow-[0_20px_50px_-20px_rgba(142,42,36,0.45)]">
            <div className="relative aspect-[9/7] w-full overflow-hidden rounded-[1.15rem] lg:aspect-[5/4]">
              <Image
                src={heroPhoto}
                alt={t.images.hero}
                fill
                preload
                sizes="(min-width: 1024px) 32rem, (min-width: 768px) 48rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section data-language-content className="border-y border-line bg-paper">
        <div data-reveal-group className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 sm:px-8 md:grid-cols-4">
          {t.trust.items.map((item, i) => {
            const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
            return (
              <div key={i} className="text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-cream text-maroon">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <DishMenu />
    </div>
  );
}
