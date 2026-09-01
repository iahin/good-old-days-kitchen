import type { ReactNode } from "react";

export function ServiceCard({
  icon,
  title,
  desc,
}: {
  icon: ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="group rounded-2xl border border-line bg-paper p-5 transition-shadow hover:shadow-[0_8px_24px_-12px_rgba(142,42,36,0.35)]">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-maroon transition-colors group-hover:bg-maroon group-hover:text-cream">
        {icon}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{desc}</p>
    </div>
  );
}
