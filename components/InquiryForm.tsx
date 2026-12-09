"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMenu } from "./MenuProvider";
import { OrderNotesField } from "./OrderNotesField";
import { sendInquiry } from "@/app/inquiries";
import { useLanguage } from "@/lib/i18n";
import { ref } from "@/lib/kitchen/model";
import { whatsappLink } from "@/lib/site-data";

export function InquiryForm({
  items,
  message,
  onSaved,
}: {
  items: Record<number, number>;
  message: string;
  onSaved: (href: string, id: string, tracking: string) => void;
}) {
  const { t } = useLanguage();
  const { prototype } = useMenu();
  const router = useRouter();
  const [method, setMethod] = useState("inquiry");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className="inquiry-form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const data = new FormData(e.currentTarget);
        const draft = {
          method,
          customer: String(data.get("customer") ?? ""),
          contact: String(data.get("contact") ?? ""),
          eventDate: String(data.get("date") ?? ""),
          notes: String(data.get("notes") ?? "").trim(),
          items: Object.entries(items).map(([id, qty]) => ({
            id: Number(id),
            qty,
          })),
        };
        setBusy(true);
        setError("");
        try {
          const signature = JSON.stringify(draft);
          let requestId = crypto.randomUUID();
          try {
            const previous = JSON.parse(
              sessionStorage.getItem("kitchen-inquiry-retry") ?? "null",
            );
            if (previous?.signature === signature) requestId = previous.id;
            sessionStorage.setItem(
              "kitchen-inquiry-retry",
              JSON.stringify({ signature, id: requestId }),
            );
          } catch {
            /* Browser storage is optional. */
          }
          const result = await sendInquiry({ ...draft, requestId });
          if (!result.id || !result.tracking) {
            setError(t.inquiry[result.error ?? "unavailable"]);
            return;
          }
          try {
            sessionStorage.removeItem("kitchen-inquiry-retry");
          } catch {}
          onSaved(
            whatsappLink(
              [ref(result.id), message, draft.notes]
                .filter(Boolean)
                .join("\n\n"),
            ),
            ref(result.id),
            result.tracking,
          );
          if (method === "demo") {
            router.push("/pay/" + result.tracking);
          }
        } catch {
          setError(t.inquiry.unavailable);
        } finally {
          setBusy(false);
        }
      }}
    >
      {prototype && (
        <p className="rounded-lg bg-cream p-3 text-sm">{t.inquiry.prototype}</p>
      )}
      <label>
        {t.inquiry.name}
        <input
          name="customer"
          required
          defaultValue={prototype ? "Sample customer" : undefined}
          autoComplete={prototype ? "off" : "name"}
          maxLength={120}
        />
      </label>
      <label>
        {t.inquiry.contact}
        <input
          name="contact"
          required
          defaultValue={prototype ? "customer@example.invalid" : undefined}
          maxLength={160}
        />
      </label>
      <label>
        {t.inquiry.date}
        <input name="date" type="date" />
      </label>
      <OrderNotesField label={t.inquiry.notes} hint={t.inquiry.notesHint} />
      <fieldset className="checkout-options" disabled={busy}>
        <legend>{t.payment.method}</legend>
        {(["inquiry", "demo"] as const).map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="method"
              value={option}
              checked={option === method}
              onChange={() => setMethod(option)}
            />
            <span>{t.payment[option]}</span>
          </label>
        ))}
      </fieldset>
      {error && <p role="alert">{error}</p>}
      <button
        disabled={busy}
        className="rounded-full bg-maroon px-5 py-3 font-semibold text-cream"
      >
        {busy
          ? t.inquiry.saving
          : method === "demo"
            ? t.payment.continue
            : t.inquiry.submit}
      </button>
    </form>
  );
}
