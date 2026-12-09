"use client";
import Link from "next/link";
import {
  useActionState,
  startTransition,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Result } from "@/lib/kitchen/model";

export function ActionForm({
  action,
  children,
  label,
  confirm,
  cancelHref,
}: {
  action: (state: Result, form: FormData) => Promise<Result>;
  children?: ReactNode;
  label: string;
  confirm?: string;
  cancelHref?: string;
}) {
  const [state, dispatch, pending] = useActionState(action, {});
  const [confirming, setConfirming] = useState(false);
  const form = useRef<HTMLFormElement>(null),
    error = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (!state.error) return;
    const field = state.field
      ? form.current?.elements.namedItem(state.field)
      : null;
    if (
      field instanceof HTMLElement &&
      field.getAttribute("type") !== "hidden"
    ) {
      const detail = field.closest("details");
      if (detail) detail.open = true;
      field.focus();
    } else error.current?.focus();
  }, [state]);
  return (
    <form
      ref={form}
      className={confirm ? "office-delete" : "office-form"}
      aria-busy={pending}
      onSubmit={(event) => {
        event.preventDefault();
        if (pending) return;
        if (confirm && !confirming) {
          setConfirming(true);
          return;
        }
        const data = new FormData(event.currentTarget);
        startTransition(() => dispatch(data));
      }}
    >
      <fieldset disabled={pending}>{children}</fieldset>
      {state.error && (
        <p className="office-error" role="alert" ref={error} tabIndex={-1}>
          {state.error}
        </p>
      )}
      {confirming && (
        <p role="alert" className="delete-prompt">
          {confirm}
        </p>
      )}
      <div className={"form-actions" + (cancelHref ? " editor-actions" : "")}>
        {cancelHref && (
          <Link href={cancelHref} className="office-secondary">
            Cancel
          </Link>
        )}
        {confirming && (
          <button
            type="button"
            disabled={pending}
            className="office-secondary"
            onClick={() => setConfirming(false)}
          >
            Keep record
          </button>
        )}
        <button
          className={confirm ? "text-danger" : "office-button"}
          disabled={pending}
        >
          {pending
            ? confirm
              ? "Deleting…"
              : "Saving…"
            : confirming
              ? "Confirm deletion"
              : label}
        </button>
      </div>
    </form>
  );
}
