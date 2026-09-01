"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import heroPhoto from "@/public/images/serving-hero.jpg";
import { SITE } from "@/lib/site-data";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { DishCard } from "@/components/DishCard";
import { CtaBanner } from "@/components/CtaBanner";
import { DISH_IMAGES } from "@/lib/dish-images";
import {
  TrayIcon,
  BoxIcon,
  PartyIcon,
  FamilyIcon,
  BriefcaseIcon,
  ChefHatIcon,
} from "@/components/Icons";

const TRUST_ICONS = [TrayIcon, BoxIcon, PartyIcon, FamilyIcon];
const SERVICE_ICONS = [TrayIcon, ChefHatIcon, BoxIcon, BriefcaseIcon];

export default function Home() {
  const { t } = useLanguage();

  const featuredServices = t.services.items.slice(0, 4);
  const featuredDishes = t.dishes.items.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-arch-pattern opacity-40" />
        <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-amber/40 bg-paper px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber">
              {t.hero.eyebrow}
            </span>
            <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-maroon sm:text-5xl">
              {t.hero.title}
            </h1>
            <p className="mt-5 font-display text-xl italic text-ink">
              &ldquo;{t.hero.quote}&rdquo;
            </p>
            <p className="mt-5 text-balance leading-relaxed text-ink-soft">
              {t.hero.body}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/menu"
                className="w-full rounded-full bg-maroon px-6 py-3 text-center text-sm font-semibold text-cream shadow-sm transition-colors hover:bg-maroon-dark sm:w-auto"
              >
                {t.hero.ctaMenu}
              </Link>
              <a
                href={SITE.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-maroon/30 bg-paper px-6 py-3 text-center text-sm font-semibold text-maroon transition-colors hover:bg-cream sm:w-auto"
              >
                {t.hero.ctaWhatsapp}
              </a>
            </div>
          </div>

          <div className="relative mx-auto mt-14 max-w-4xl overflow-hidden rounded-3xl shadow-[0_20px_50px_-20px_rgba(142,42,36,0.45)]">
            <div className="relative aspect-[9/7] w-full">
              <Image
                src={heroPhoto}
                alt="A guest being served a full plate at a Good Old Days buffet"
                fill
                preload
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-line bg-paper">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 py-10 sm:px-8 md:grid-cols-4">
          {t.trust.items.map((item, i) => {
            const Icon = TRUST_ICONS[i % TRUST_ICONS.length];
            return (
              <div key={item.title} className="text-center">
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

      {/* Featured dishes */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow={t.dishes.eyebrow}
          title={t.dishes.title}
          subtitle={t.dishes.subtitle}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDishes.map((dish, i) => (
            <DishCard key={dish.name} {...dish} image={DISH_IMAGES[i]} index={i} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/menu"
            className="text-sm font-semibold text-maroon underline decoration-amber decoration-2 underline-offset-4 hover:text-maroon-dark"
          >
            {t.hero.ctaMenu} &rarr;
          </Link>
        </div>
      </section>

      {/* Services */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading
            eyebrow={t.services.eyebrow}
            title={t.services.title}
            subtitle={t.services.subtitle}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service, i) => {
              const Icon = SERVICE_ICONS[i % SERVICE_ICONS.length];
              return (
                <ServiceCard
                  key={service.title}
                  icon={<Icon className="h-5 w-5" />}
                  title={service.title}
                  desc={service.desc}
                />
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
