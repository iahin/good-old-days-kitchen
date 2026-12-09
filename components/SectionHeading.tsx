export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  heading: Heading = "h2",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  heading?: "h1" | "h2";
}) {
  const isCenter = align === "center";
  return (
    <div data-reveal className={`max-w-4xl ${isCenter ? "mx-auto text-center" : "text-left"}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber">
          {eyebrow}
        </span>
      )}
      <Heading className="mt-3 text-balance font-display text-4xl font-semibold leading-[1.06] tracking-tight text-maroon sm:text-5xl lg:text-6xl">
        {title}
      </Heading>
      {subtitle && <p className="mt-3 text-balance text-ink-soft">{subtitle}</p>}
    </div>
  );
}
