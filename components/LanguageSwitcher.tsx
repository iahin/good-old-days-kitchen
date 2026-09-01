"use client";

import { LANGUAGES } from "@/lib/i18n";
import { useLanguage } from "@/lib/i18n";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-0.5 rounded-full border border-line bg-paper p-1 ${className}`}
      role="group"
      aria-label="Language"
    >
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          title={l.full}
          aria-pressed={lang === l.code}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors ${
            lang === l.code
              ? "bg-maroon text-cream"
              : "text-ink-soft hover:text-ink"
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
