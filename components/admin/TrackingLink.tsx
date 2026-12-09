"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { OrderProgress } from "../OrderProgress";
import type { Status } from "@/lib/kitchen/model";
import { OfficeIcon } from "./OfficeIcon";

export function TrackingLink({
  token,
  status,
  reached,
}: {
  token: string;
  status: Status;
  reached: Status[];
}) {
  const path = "/track/" + token;
  const [copied, setCopied] = useState(false),
    [manual, setManual] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (manual) {
      field.current?.focus();
      field.current?.select();
    }
  }, [manual]);
  async function copy() {
    const url = new URL(path, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setManual("");
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setManual(url);
    }
  }
  return (
    <section className="ticket-tracking">
      <div className="tracking-caption">
        <OfficeIcon name="chain" />
        <h2>Customer tracking</h2>
      </div>
      <OrderProgress status={status} reached={reached} label="Order progress" />
      <div className="tracking-controls">
        <Link
          href={path}
          target="_blank"
          rel="noreferrer"
          aria-label="Open customer tracking page in a new tab"
        >
          <OfficeIcon name="external" />
          Open page
        </Link>
        <button type="button" onClick={copy} data-copied={copied}>
          <OfficeIcon name={copied ? "check" : "copy"} />
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>
      <span className="sr-only" role="status">
        {copied ? "Tracking link copied" : ""}
      </span>
      {manual && (
        <label className="tracking-fallback">
          Copy this tracking link
          <input
            ref={field}
            readOnly
            value={manual}
            onFocus={(e) => e.target.select()}
          />
        </label>
      )}
    </section>
  );
}
