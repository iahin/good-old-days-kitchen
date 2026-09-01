"use client";

import { useLanguage } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { DishCard } from "@/components/DishCard";
import { CtaBanner } from "@/components/CtaBanner";
import { DISH_IMAGES } from "@/lib/dish-images";
import {
  TrayIcon,
  ChefHatIcon,
  BoxIcon,
  BriefcaseIcon,
  PartyIcon,
  FamilyIcon,
  MicIcon,
  SparkleIcon,
} from "@/components/Icons";

const SERVICE_ICONS = [
  TrayIcon,
  ChefHatIcon,
  BoxIcon,
  BriefcaseIcon,
  PartyIcon,
  FamilyIcon,
  MicIcon,
  SparkleIcon,
];

export default function MenuPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-4 sm:px-8">
        <SectionHeading
          eyebrow={t.dishes.eyebrow}
          title={t.dishes.title}
          subtitle={t.dishes.subtitle}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.dishes.items.map((dish, i) => (
            <DishCard key={dish.name} {...dish} image={DISH_IMAGES[i]} index={i} />
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-ink-soft">{t.dishes.note}</p>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((service, i) => {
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
      </section>

      <CtaBanner />
    </div>
  );
}
