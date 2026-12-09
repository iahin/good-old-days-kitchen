"use client";

import { useId, useState } from "react";
import { orderNoteLimit } from "@/lib/kitchen/model";

export function OrderNotesField({
  label,
  hint,
  initial = "",
  onValueChange,
}: {
  label: string;
  hint: string;
  initial?: string;
  onValueChange?: (value: string) => void;
}) {
  const id = useId();
  const [notes, setNotes] = useState(initial);

  return (
    <div className="order-notes-field">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        name="notes"
        rows={4}
        maxLength={orderNoteLimit}
        aria-describedby={id + "-hint"}
        value={notes}
        onChange={(event) => {
          setNotes(event.target.value);
          onValueChange?.(event.target.value);
        }}
      />
      <div className="notes-guidance">
        <small id={id + "-hint"}>{hint}</small>
        <small aria-hidden="true">
          {notes.length} / {orderNoteLimit}
        </small>
      </div>
    </div>
  );
}
