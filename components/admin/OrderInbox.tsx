"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ref } from "@/lib/kitchen/model";
import { OfficeIcon } from "./OfficeIcon";

type Arrival = { id: string; customer: string; at: string };
const arrivalTime = new Intl.DateTimeFormat("en-PH", {
  timeZone: "Asia/Manila",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});
export function OrderInbox({
  unread,
  connected,
  permission,
  onEnable,
  onRead,
  onClear,
  revision,
}: {
  unread: string[];
  connected: boolean;
  permission: string;
  onEnable: () => void;
  onRead: (id: string) => void;
  onClear: () => void;
  revision: string;
}) {
  const [open, setOpen] = useState(false),
    [rows, setRows] = useState<Arrival[] | null>(null),
    [failed, setFailed] = useState(false),
    [attempt, retry] = useState(0);
  const root = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    close = useRef<HTMLButtonElement>(null);
  const panel = useId(),
    heading = useId();
  useEffect(() => {
    if (!open) return;
    close.current?.focus({ preventScroll: true });
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !root.current?.contains(e.target))
        setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch("/admin/alerts?recent=1", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!res.ok) throw Error();
        const data = await res.json();
        if (!controller.signal.aborted) {
          setRows(data.rows);
          setFailed(false);
        }
      } catch {
        if (!controller.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => controller.abort();
  }, [open, revision, attempt]);
  return (
    <div
      className="arrival-inbox"
      ref={root}
      onBlur={(e) => {
        if (
          e.relatedTarget instanceof Node &&
          !e.currentTarget.contains(e.relatedTarget)
        )
          setOpen(false);
      }}
    >
      <span className="inbox-live" data-live={connected}>
        <i />
        {connected ? "Live" : "Reconnecting"}
      </span>
      <button
        type="button"
        className="inbox-trigger"
        ref={trigger}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={panel}
        aria-label={
          "Order notifications" +
          (unread.length ? ", " + unread.length + " unread" : "")
        }
        onClick={() => setOpen((v) => !v)}
      >
        <OfficeIcon name="bell" />
        {unread.length > 0 && <b key={unread.length}>{unread.length}</b>}
      </button>
      <span className="sr-only" role="status">
        {unread.length > 0 ? unread.length + " unread order notifications" : ""}
      </span>
      {open && (
        <section
          id={panel}
          role="dialog"
          aria-labelledby={heading}
          className="inbox-panel"
        >
          <header>
            <div>
              <h2 id={heading}>Order notifications</h2>
              <p>
                {unread.length ? unread.length + " unread" : "Recent arrivals"}
              </p>
            </div>
            <button
              ref={close}
              className="office-icon-action"
              aria-label="Close notifications"
              onClick={() => {
                setOpen(false);
                trigger.current?.focus();
              }}
            >
              <OfficeIcon name="close" />
            </button>
          </header>
          <div className="inbox-entries">
            {failed ? (
              <div className="inbox-empty">
                Couldn’t load recent orders.{" "}
                <button onClick={() => retry((n) => n + 1)}>Retry</button>
              </div>
            ) : rows === null ? (
              <p className="inbox-empty">Loading recent orders…</p>
            ) : !rows.length ? (
              <p className="inbox-empty">New orders will appear here.</p>
            ) : (
              rows.map((row) => (
                <Link
                  key={row.id}
                  className="inbox-entry"
                  href={"/admin/orders/" + row.id}
                  onClick={() => {
                    onRead(row.id);
                    setOpen(false);
                  }}
                  data-unread={unread.includes(row.id)}
                >
                  <span className="inbox-mark">
                    <OfficeIcon name="orders" />
                  </span>
                  <span>
                    <strong>{row.customer}</strong>
                    <small>
                      {ref(row.id)} · {arrivalTime.format(new Date(row.at))}
                    </small>
                  </span>
                  <OfficeIcon name="chevron" />
                </Link>
              ))
            )}
          </div>
          <footer>
            {permission === "default" && (
              <button onClick={onEnable}>Enable device alerts</button>
            )}
            {unread.length > 0 ? (
              <button onClick={onClear}>Mark all read</button>
            ) : (
              <Link href="/admin/orders" onClick={() => setOpen(false)}>
                View orders <OfficeIcon name="arrow" />
              </Link>
            )}
          </footer>
        </section>
      )}
    </div>
  );
}
