"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { observeReveals } from "@/docs/reveal.mjs";

export default function Template({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (root.current) return observeReveals(root.current);
  }, []);

  return <div ref={root} className="page-entry">{children}</div>;
}
