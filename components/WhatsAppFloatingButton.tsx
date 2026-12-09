"use client";

import { useLanguage } from "@/lib/i18n";
import { whatsappLink } from "@/lib/site-data";
import { ChatIcon } from "@/components/Icons";

export function WhatsAppFloatingButton() {
  const { t } = useLanguage();

  return (
    <a data-language-content
      href={whatsappLink(t.contact.inquiry)}
      aria-label={t.hero.ctaWhatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-maroon px-4 py-3 text-sm font-semibold text-cream shadow-lg shadow-maroon/30 hover:bg-maroon-dark"
    >
      <ChatIcon className="h-5 w-5" />
      <span className="hidden sm:inline">{t.hero.ctaWhatsapp}</span>
    </a>
  );
}
