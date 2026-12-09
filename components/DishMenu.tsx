"use client";
import { useLanguage } from "@/lib/i18n";
import { useMenu } from "./MenuProvider";
import { price } from "@/lib/kitchen/model";
import { DishCard } from "./DishCard";
import { SectionHeading } from "./SectionHeading";

export function DishMenu({ heading = "h2" }: { heading?: "h1" | "h2" }) {
  const { lang, t } = useLanguage();
  const { items } = useMenu();
  const categories = (["mains", "sides"] as const).filter((id) =>
    items.some((item) => item.category === id),
  );
  const CategoryHeading = heading === "h1" ? "h2" : "h3";
  return (
    <section
      data-language-content
      className="mx-auto w-full max-w-7xl px-3 py-14 sm:px-8 lg:py-20"
    >
      <SectionHeading
        heading={heading}
        eyebrow={t.dishes.eyebrow}
        title={t.nav.menu}
        subtitle={t.dishes.subtitle}
      />
      <nav
        aria-label={t.nav.menu}
        className="my-8 flex flex-wrap justify-center gap-2 sm:my-12"
      >
        {categories.map((id) => (
          <a key={id} className="menu-category-link" href={`#menu-${id}`}>
            {t.dishes.categories[id]}
          </a>
        ))}
      </nav>
      {categories.map((id) => (
        <div key={id} id={`menu-${id}`} className="mb-12 scroll-mt-24 sm:mb-16">
          <CategoryHeading className="mb-5 border-b border-line pb-3 font-display text-3xl font-semibold text-maroon">
            {t.dishes.categories[id]}
          </CategoryHeading>
          <div data-reveal-group className="menu-grid">
            {items
              .filter((d) => d.category === id)
              .map((d) => (
                <DishCard
                  key={d.id}
                  {...(d.copy[lang] ?? d.copy.en)}
                  image={d.image}
                  index={d.id}
                  priceLabel={
                    d.price_cents === null
                      ? t.dishes.onRequest
                      : price(d.price_cents)
                  }
                />
              ))}
          </div>
        </div>
      ))}
      <p className="mx-auto max-w-2xl text-center text-sm text-ink-soft">
        {items.length ? t.dishes.note : t.dishes.unavailable}
      </p>
    </section>
  );
}
