import { randomUUID } from "node:crypto";
import Link from "next/link";
import type { ReactNode } from "react";
import { change } from "@/app/admin/actions";
import { sections, type Section } from "@/lib/kitchen/sections";
import { OfficeIcon } from "./OfficeIcon";
import { ActionForm } from "./ActionForm";
export function Editor({
  section,
  id,
  version = 0,
  title,
  parent,
  overview,
  children,
}: {
  section: Section;
  id: string | null;
  version?: number;
  title?: string;
  parent?: { id: string; href: string; label: string };
  overview?: ReactNode;
  children: ReactNode;
}) {
  const spec = sections[section];
  const form = (
    <ActionForm
      cancelHref={parent?.href ?? "/admin/" + section}
      label={"Save " + spec.singular}
      action={change.bind(null, section, id, version, "save")}
    >
      {parent && (
        <input type="hidden" name="workflowParent" value={parent.id} />
      )}
      {!id && (section === "stocktakes" || section === "accounting") && (
        <input type="hidden" name="submissionId" value={randomUUID()} />
      )}
      {children}
    </ActionForm>
  );
  return (
    <>
      <Link className="office-back" href={parent?.href ?? "/admin/" + section}>
        <OfficeIcon name="back" /> {parent?.label ?? spec.title}
      </Link>
      {!overview && (
        <div className="office-heading">
          <h1>{title ?? spec.action}</h1>
        </div>
      )}
      {overview}
      {overview ? (
        <details className="office-group order-edit">
          <summary>Edit order details</summary>
          {form}
        </details>
      ) : (
        form
      )}
      {id && (
        <ActionForm
          action={change.bind(null, section, id, version, "delete")}
          confirm={
            "Delete this " +
            spec.singular +
            "? It will be removed from active records."
          }
          label={"Delete " + spec.singular}
        >
          {parent && (
            <input type="hidden" name="workflowParent" value={parent.id} />
          )}
        </ActionForm>
      )}
    </>
  );
}
