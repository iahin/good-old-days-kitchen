"use client";
import Link from "next/link";
import { OfficeIcon } from "./admin/OfficeIcon";
import { OrderProgress } from "./OrderProgress";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n";
import type { Status } from "@/lib/kitchen/model";

export function TrackingStatus({
  paymentLink,
  hasReceipt,
  lines,
  reference,
  status,
  date,
  updates,
}: {
  paymentLink: string | null;
  hasReceipt: boolean;
  lines: { name: string; qty: number }[];
  reference: string;
  status: Status;
  date: string | null;
  updates: { status: Status; at: string }[];
}) {
  const { t, lang } = useLanguage(),
    router = useRouter();
  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const timer = setInterval(refresh, 15000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [router]);
  const locale = lang === "tl" ? "fil-PH" : "en-PH";
  const latest = updates.at(-1);
  function timestamp(at: string) {
    return new Date(at).toLocaleString(locale, {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Manila",
    });
  }
  return (
    <article className="journey-wrap track-workspace" data-language-content>
      <div className="journey-heading">
        <div>
          <p className="journey-ref">{reference}</p>
          <h1>{t.tracking.title}</h1>
        </div>
      </div>
      <section className="tracking-banner" data-stage={status}>
        <span className="stage-icon">
          <OfficeIcon
            name={
              status === "Completed"
                ? "check"
                : status === "Preparing"
                  ? "menu"
                  : status === "Cancelled"
                    ? "close"
                    : "orders"
            }
          />
        </span>
        <div>
          <p>{t.journey.current}</p>
          <h2 aria-live="polite">{t.tracking.status[status]}</h2>
        </div>
        {latest && (
          <div className="track-updated">
            <p>{t.journey.updated}</p>
            <time dateTime={latest.at}>{timestamp(latest.at)}</time>
          </div>
        )}
      </section>
      <div className="journey-grid">
        <section className="journey-card track-progress">
          <h2>
            <OfficeIcon name="clock" />
            {t.journey.progress}
          </h2>
          <OrderProgress
            status={status}
            reached={updates.map((u) => u.status)}
            label={t.tracking.title}
            labels={t.tracking.status}
          />
          <details className="track-history">
            <summary>{t.tracking.history}</summary>
            <ol>
              {[...updates].reverse().map((u, i) => (
                <li key={i}>
                  <strong>{t.tracking.status[u.status]}</strong>
                  <time dateTime={u.at}>{timestamp(u.at)}</time>
                </li>
              ))}
            </ol>
          </details>
        </section>
        <section className="journey-card tracking-order">
          <h2>
            <OfficeIcon name="menu" />
            {t.payment.summary}
          </h2>
          {date && (
            <div className="track-service">
              <OfficeIcon name="day" />
              <div>
                <small>{t.tracking.service}</small>
                <strong>
                  {new Date(date + "T00:00:00Z").toLocaleDateString(locale, {
                    dateStyle: "long",
                    timeZone: "UTC",
                  })}
                </strong>
              </div>
            </div>
          )}
          <ul>
            {lines.map((line, i) => (
              <li key={i}>
                <strong>{line.name}</strong>
                <span>&times; {line.qty}</span>
              </li>
            ))}
          </ul>
          {paymentLink && (
            <div className="journey-actions">
              <Link className="journey-secondary" href={paymentLink}>
                {hasReceipt ? t.payment.viewReceipt : t.payment.continue}
                <OfficeIcon name="arrow" />
              </Link>
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
