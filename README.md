# Good Old Days by Jason's Kitchen

Marketing site for a Pampanga-based Filipino catering business — food trays, bento
meals, corporate lunch, and event catering. Built with Next.js 16 (App Router),
TypeScript, and Tailwind CSS 4.

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `app/` — Home, Menu, About, Contact pages
- `components/` — Navbar, Footer, cards, icons, language switcher
- `lib/i18n.tsx` — trilingual content (English / Tagalog / Kapampangan) and the
  `LanguageProvider` context that drives the EN / TL / PAM switcher in the navbar
- `lib/site-data.ts` — phone, email, and WhatsApp link constants

## Known gaps / before going live

- **All photography is placeholder.** Dish and hero images are currently styled
  gradient cards, not real photos — swap in actual food photography and a real
  logo file when available.
- **`lib/site-data.ts`**: `facebookLink` is left blank on purpose (no real page
  URL was provided) — fill in before launch.
- **Kapampangan copy** (`lib/i18n.tsx`, the `pam` dictionary) was AI-translated.
  It's usable but should be reviewed by a native speaker before publishing, since
  Kapampangan is a lower-resource language and nuance can slip.
- No backend/database — this is a static marketing site. Inquiries go through
  WhatsApp, phone, or email links, not a submitted form.
