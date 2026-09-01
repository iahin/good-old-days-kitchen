const PATTERNS = [
  "from-maroon to-amber",
  "from-amber to-maroon-dark",
  "from-maroon-dark to-amber-light",
  "from-amber-light to-maroon",
];

export function DishCard({
  name,
  desc,
  tag,
  index = 0,
}: {
  name: string;
  desc: string;
  tag: string;
  index?: number;
}) {
  const gradient = PATTERNS[index % PATTERNS.length];

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper">
      <div className={`relative flex h-36 items-center justify-center bg-gradient-to-br ${gradient}`}>
        <svg viewBox="0 0 24 24" className="h-10 w-10 text-cream/85" fill="none" stroke="currentColor" strokeWidth={1.4}>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 4v3M12 17v3M4 12h3M17 12h3" strokeOpacity={0.5} />
        </svg>
        <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-maroon">
          {tag}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-display text-base font-semibold text-ink">{name}</h3>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{desc}</p>
      </div>
    </div>
  );
}
