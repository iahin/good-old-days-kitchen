"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { SITE } from "@/lib/site-data";
import { Logo } from "@/components/Logo";
import { PhoneIcon, MailIcon } from "@/components/Icons";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer data-language-content className="border-t border-line bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 font-display text-lg italic text-ink-soft">
              &ldquo;{t.hero.quote}&rdquo;
            </p>
          </div>

          <div className="grid gap-6 min-[440px]:grid-cols-[auto_auto] min-[440px]:gap-10 lg:gap-16">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
                {t.nav.menu}
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-soft">
                <li><Link href="/" className="hover:text-maroon">{t.nav.home}</Link></li>
                <li><Link href="/menu" className="hover:text-maroon">{t.nav.menu}</Link></li>
                <li><Link href="/about" className="hover:text-maroon">{t.nav.about}</Link></li>
                <li><Link href="/contact" className="hover:text-maroon">{t.nav.contact}</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-amber">
                {t.contact.eyebrow}
              </h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-soft">
                <li>
                  <a href={SITE.phoneLink} className="flex items-center gap-2 hover:text-maroon">
                    <PhoneIcon className="h-4 w-4" /> {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={SITE.emailLink} className="flex items-center gap-2 hover:text-maroon">
                    <MailIcon className="h-4 w-4" /> {SITE.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {SITE.name}. {t.footer.rights}</p>
          <Link className="underline underline-offset-4 hover:text-maroon" href="/admin">{t.footer.staff}</Link>
        </div>
      </div>
    </footer>
  );
}
