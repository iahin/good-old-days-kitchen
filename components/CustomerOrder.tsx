"use client";

import { useState } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { whatsappLink } from "@/lib/site-data";
import { useMenu } from "./MenuProvider";
import { OrderNotesField } from "./OrderNotesField";
import { InquiryForm } from "./InquiryForm";
import { CartIcon } from "@/components/Icons";
import { QuantityControl } from "@/components/QuantityControl";

import Link from "next/link";
import { OfficeIcon } from "./admin/OfficeIcon";
export function CustomerOrder() {
  const { lang, t } = useLanguage();
  const { items: menu, tracked } = useMenu();
  const [fallbackNotes, setFallbackNotes] = useState("");
  const [receipt, setReceipt] = useState<{
    href: string;
    id: string;
    tracking: string;
  } | null>(null);
  const label = (index: number) => {
    const item = menu.find((d) => d.id === index);
    return item?.copy[lang] ?? item?.copy.en;
  };
  const { items, clear } = useCart();

  const entries = Object.entries(items)
    .map(([indexStr, qty]) => ({ index: Number(indexStr), qty }))
    .filter(({ qty }) => qty > 0)
    .sort((a, b) => a.index - b.index);

  const message = (() => {
    const lines = entries
      .map(({ index, qty }) => `- ${qty}x ${label(index)?.name ?? ""}`)
      .join("\n");
    const text = `${t.cart.messageGreeting}\n${lines}\n\n${t.cart.messageClosing}`;
    return text;
  })();

  return (
    <div className="journey-wrap" data-language-content>
      <div className="journey-heading">
        <div>
          <h1>{t.cart.title}</h1>
        </div>
        <Link className="journey-secondary" href="/menu">
          {t.nav.menu}
          <OfficeIcon name="arrow" />
        </Link>
      </div>
      {receipt ? (
        <section className="journey-card order-confirmation" role="status">
          <span className="journey-mark">
            <OfficeIcon name="check" />
          </span>
          <p className="journey-ref">{receipt.id}</p>
          <h2>{t.inquiry.saved}</h2>
          <div className="journey-actions">
            <a
              className="journey-secondary"
              href={receipt.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.inquiry.continue}
            </a>
            <Link
              className="journey-primary"
              href={"/track/" + receipt.tracking}
            >
              {t.tracking.link}
              <OfficeIcon name="arrow" />
            </Link>
          </div>
        </section>
      ) : !entries.length ? (
        <div className="journey-card order-confirmation">
          <CartIcon className="size-7" />
          <p>{t.cart.empty}</p>
        </div>
      ) : (
        <div className="journey-grid">
          <section className="journey-card">
            <h2>
              <OfficeIcon name="menu" />
              {t.payment.summary}
            </h2>
            <ul className="basket-lines">
              {entries.map(({ index }) => {
                const dish = label(index),
                  photo = menu.find((item) => item.id === index)?.image;
                if (!dish) return null;
                return (
                  <li key={index}>
                    <span className="basket-photo">
                      {photo ? (
                        <Image
                          src={photo}
                          alt=""
                          width={64}
                          height={64}
                          unoptimized={photo.startsWith("https://")}
                        />
                      ) : (
                        <OfficeIcon name="menu" />
                      )}
                    </span>
                    <strong>{dish.name}</strong>
                    <QuantityControl index={index} name={dish.name} />
                  </li>
                );
              })}
            </ul>
            <div className="journey-actions">
              <button
                className="journey-secondary"
                onClick={() => {
                  setFallbackNotes("");
                  clear();
                }}
              >
                {t.cart.clearButton}
              </button>
            </div>
          </section>
          <section className="journey-card order-fields">
            <h2>
              <OfficeIcon name="note" />
              {t.journey.details}
            </h2>
            {tracked ? (
              <InquiryForm
                items={items}
                message={message}
                onSaved={(href, id, tracking) => {
                  setReceipt({ href, id, tracking });
                  clear();
                }}
              />
            ) : (
              <div className="inquiry-form">
                <OrderNotesField
                  label={t.inquiry.notes}
                  hint={t.inquiry.notesHint}
                  initial={fallbackNotes}
                  onValueChange={setFallbackNotes}
                />
                <div className="journey-actions">
                  <a
                    className="journey-primary"
                    href={whatsappLink(
                      [message, fallbackNotes.trim()]
                        .filter(Boolean)
                        .join("\n\n"),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setFallbackNotes("");
                      clear();
                    }}
                  >
                    {t.cart.orderButton}
                  </a>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
