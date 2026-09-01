"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { SectionHeading } from "@/components/SectionHeading";
import { CtaBanner } from "@/components/CtaBanner";
import servingLeft from "@/public/images/buffet-serving-left.jpg";
import servingRight from "@/public/images/buffet-serving-right.jpg";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="mx-auto max-w-3xl px-5 pt-16 pb-4 sm:px-8">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-5">
          {t.about.paragraphs.map((p, i) => (
            <p key={i} className="text-balance text-center leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </div>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={servingLeft}
              alt="Servers plating trays of food at a Good Old Days event"
              fill
              sizes="(min-width: 640px) 24rem, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-sm">
            <Image
              src={servingRight}
              alt="Staff serving buffet trays at a Good Old Days catering event"
              fill
              sizes="(min-width: 640px) 24rem, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <h3 className="text-center font-display text-2xl font-semibold text-maroon">
          {t.about.valuesTitle}
        </h3>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {t.about.values.map((v) => (
            <div
              key={v.title}
              className="rounded-2xl border border-line bg-paper p-6 text-center"
            >
              <h4 className="font-display text-lg font-semibold text-ink">{v.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}
