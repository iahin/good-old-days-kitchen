"use client";

import { useLanguage } from "@/lib/i18n";
import { SITE } from "@/lib/site-data";
import { SectionHeading } from "@/components/SectionHeading";
import { PhoneIcon, MailIcon, ChatIcon, MapPinIcon } from "@/components/Icons";

export default function ContactPage() {
  const { t } = useLanguage();

  const channels = [
    {
      icon: ChatIcon,
      label: t.contact.whatsappLabel,
      value: SITE.phoneDisplay,
      href: SITE.whatsappLink,
      external: true,
    },
    {
      icon: PhoneIcon,
      label: t.contact.phoneLabel,
      value: SITE.phoneDisplay,
      href: SITE.phoneLink,
      external: false,
    },
    {
      icon: MailIcon,
      label: t.contact.emailLabel,
      value: SITE.email,
      href: SITE.emailLink,
      external: false,
    },
  ];

  return (
    <div>
      <section className="mx-auto max-w-3xl px-5 pt-16 pb-4 sm:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />
      </section>

      <section className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="flex flex-col items-center rounded-2xl border border-line bg-paper p-6 text-center transition-shadow hover:shadow-[0_8px_24px_-12px_rgba(142,42,36,0.35)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-maroon">
                <c.icon className="h-5 w-5" />
              </span>
              <span className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-amber">
                {c.label}
              </span>
              <span className="mt-1 text-sm font-medium text-ink">{c.value}</span>
            </a>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-ink-soft">
          <MapPinIcon className="h-4 w-4 text-maroon" />
          <span>
            {t.contact.areaLabel}: {t.contact.area}
          </span>
        </div>

        <div className="mx-auto mt-12 max-w-md rounded-2xl border border-line bg-cream p-6">
          <h3 className="font-display text-base font-semibold text-maroon">
            {t.contact.tipsTitle}
          </h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-soft">
            {t.contact.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
