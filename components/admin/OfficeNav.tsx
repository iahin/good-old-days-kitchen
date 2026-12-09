"use client";
import { OfficeIcon } from "./OfficeIcon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sections, type Section } from "@/lib/kitchen/sections";
const groups: [string, Section[]][] = [
  ["Service", ["orders", "menu"]],
  ["Stockroom", ["inventory", "stocktakes"]],
  ["Books", ["accounting"]],
];
export function OfficeNav() {
  const path = usePathname();
  return (
    <nav aria-label="Staff workspace" className="office-nav">
      <Link
        href="/admin"
        title="Overview"
        aria-current={path === "/admin" ? "page" : undefined}
      >
        <OfficeIcon name="overview" />
        <span>Overview</span>
      </Link>
      {groups.map(([name, keys]) => (
        <div key={name}>
          <span>{name}</span>
          {keys.map((key) => (
            <Link
              key={key}
              title={sections[key].title}
              href={"/admin/" + key}
              aria-current={path.split("/")[2] === key ? "page" : undefined}
            >
              <OfficeIcon name={key} />
              <span>{sections[key].title}</span>
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
