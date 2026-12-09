"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { Logo } from "@/components/Logo";
import { CartWidget } from "@/components/CartWidget";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/menu", label: t.nav.menu },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header
      className="site-header sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur"
      onKeyDown={(event) => {
        if (
          event.key === "Escape" &&
          open &&
          !(event.target instanceof Element && event.target.closest("dialog"))
        ) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Logo />

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitcher />
          <nav
            data-language-content
            className="flex items-center gap-5 border-l border-line pl-6"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className="nav-link inline-flex min-h-11 items-center text-sm font-medium text-ink-soft hover:text-maroon"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            ref={toggle}
            className="flex size-11 items-center justify-center rounded-full border border-line text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={t.nav.menu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            <span className="menu-glyph" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
          <CartWidget />
        </div>
      </div>

      <div
        id="mobile-navigation"
        className="mobile-navigation grid lg:hidden"
        data-open={open}
        inert={!open}
      >
        <div className="overflow-hidden">
          <div className="border-t border-line bg-cream px-5 pb-5 pt-2">
            <nav data-language-content className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-medium text-ink-soft hover:bg-paper hover:text-maroon aria-[current=page]:bg-paper aria-[current=page]:text-maroon"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-3 flex">
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
