"use client";
import Link from "next/link";
import { price } from "@/lib/kitchen/model";
import { useLanguage } from "@/lib/i18n";
import { OfficeIcon } from "./admin/OfficeIcon";
import { PaymentHeader } from "./PaymentHeader";

export function PaymentReceipt({
  token,
  reference,
  receipt,
  amount,
  at,
}: {
  token: string;
  reference: string;
  receipt: string;
  amount: number;
  at: string;
}) {
  const { t, lang } = useLanguage();
  const tracking = "/track/" + token;
  return (
    <div className="payment-screen" data-language-content>
      <PaymentHeader tracking={tracking} />
      <main className="receipt-paper">
        <div className="receipt-lead">
          <span className="receipt-mark">
            <OfficeIcon name="check" />
          </span>
          <p>{t.payment.testMode}</p>
          <h1>{t.payment.approved}</h1>
          <strong>{price(amount)}</strong>
        </div>
        <div className="receipt-body">
          <h2>
            <OfficeIcon name="orders" />
            {t.payment.receipt}
          </h2>
          <dl>
            <div>
              <dt>{t.cart.title}</dt>
              <dd>{reference}</dd>
            </div>
            <div>
              <dt>{t.journey.paidAt}</dt>
              <dd>
                <time dateTime={at}>
                  {new Date(at).toLocaleString(
                    lang === "tl" ? "fil-PH" : "en-PH",
                    {
                      dateStyle: "medium",
                      timeStyle: "short",
                      timeZone: "Asia/Manila",
                    },
                  )}
                </time>
              </dd>
            </div>
            <div>
              <dt>{t.payment.receipt}</dt>
              <dd>
                <code>{receipt}</code>
              </dd>
            </div>
          </dl>
          <p>{t.payment.hint}</p>
          <div className="receipt-actions">
            <button onClick={() => window.print()}>{t.journey.print}</button>
            <Link className="pay-action" href={tracking}>
              {t.payment.openOrder}
              <OfficeIcon name="arrow" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
