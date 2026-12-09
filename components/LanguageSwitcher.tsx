"use client";
import { LANGUAGES, useLanguage } from "@/lib/i18n";
import { isLanguage } from "@/lib/i18n/catalog";

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();
  return (
    <label className="language-switch" title={t.nav.language}>
      <span aria-hidden="true" key={lang}>
        {lang.toUpperCase()}
      </span>
      <select
        aria-label={t.nav.language}
        value={lang}
        onChange={(event) => {
          const code = event.target.value;
          if (isLanguage(code)) setLang(code);
        }}
      >
        {LANGUAGES.map(({ code, full }) => (
          <option key={code} value={code} lang={code}>
            {full}
          </option>
        ))}
      </select>
    </label>
  );
}
