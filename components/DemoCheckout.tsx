"use client";

import Image from "next/image";
import { PaymentHeader } from "./PaymentHeader";
import { OfficeIcon } from "./admin/OfficeIcon";
import type { customerCheckout } from "@/lib/kitchen/checkout";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { payDemo } from "@/app/demo-payment";
import { useLanguage } from "@/lib/i18n";
import { price } from "@/lib/kitchen/model";

type Checkout = NonNullable<Awaited<ReturnType<typeof customerCheckout>>>;
export function DemoCheckout({ checkout }: { checkout: Checkout }) {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const tracking = "/track/" + checkout.token;
  async function pay() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      const ok = await payDemo(checkout.token, checkout.due);
      setFailed(!ok);
      if (ok) router.replace("/pay/" + checkout.token + "/receipt");
      else router.refresh();
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="payment-screen" data-language-content>
      <PaymentHeader tracking={tracking} />
      <main className="payment-main">
        <header className="payment-title">
          <div className="payment-reference">
            <OfficeIcon name="orders" />
            {checkout.reference}
          </div>
          <h1>{t.payment.review}</h1>
        </header>
        <div className="payment-layout">
          <section className="payment-summary">
            <h2>{t.payment.summary}</h2>
            <ul>
              {checkout.items.map((item) => (
                <li key={item.id}>
                  <span className="pay-thumb">
                    {item.image ? (
                      <Image
                        src={item.image}
                        unoptimized={item.image.startsWith("https://")}
                        alt=""
                        width={56}
                        height={56}
                      />
                    ) : (
                      <OfficeIcon name="menu" />
                    )}
                  </span>
                  <div>
                    <strong>{item.name}</strong>
                    <small className="pay-qty">
                      {t.payment.quantity} {item.qty}
                    </small>
                  </div>
                  <span className="pay-qty">
                    {item.unit !== null
                      ? price(item.unit * item.qty)
                      : checkout.sample
                        ? price(10000 * item.qty)
                        : ""}
                  </span>
                </li>
              ))}
            </ul>
            {(checkout.date || checkout.quote !== null) && (
              <dl>
                {checkout.date && (
                  <div>
                    <dt>{t.tracking.service}</dt>
                    <dd>
                      {new Intl.DateTimeFormat(
                        lang === "tl" ? "fil-PH" : "en-PH",
                        { dateStyle: "medium", timeZone: "UTC" },
                      ).format(new Date(checkout.date + "T00:00:00Z"))}
                    </dd>
                  </div>
                )}
                {checkout.quote !== null && (
                  <div>
                    <dt>{t.payment.quote}</dt>
                    <dd>{price(checkout.quote)}</dd>
                  </div>
                )}
              </dl>
            )}
          </section>
          <section className="payment-terminal" aria-live="polite">
            <div className="pay-total">
              <span className="pay-mode">
                <i />
                {t.payment.testMode}
              </span>
              <h2>{t.payment.balance}</h2>
              <strong>{price(checkout.due)}</strong>
            </div>
            <div className="pay-method">
              <h3>
                <span className="pay-icon">
                  <OfficeIcon name={"accounting"} />
                </span>
                {t.payment.wallet}
              </h3>
              <p>{t.payment.hint}</p>
              {checkout.sample && <p>{t.payment.sample}</p>}
              {failed && <p role="alert">{t.payment.retry}</p>}
              {checkout.due > 0 ? (
                <button
                  className="pay-action"
                  type="button"
                  disabled={busy}
                  onClick={pay}
                >
                  {busy ? t.payment.pending : t.payment.pay}
                  <OfficeIcon name="arrow" />
                </button>
              ) : (
                <p>{t.payment.unavailable}</p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
