export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-maroon sm:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-balance text-ink-soft">{subtitle}</p>}
    </div>
  );
}
