import type { ReactNode } from "react";
export function Field({
  label,
  name,
  value = "",
  type = "text",
  required = false,
  step,
  min,
  max,
  readOnly = false,
}: {
  label: string;
  name: string;
  value?: string | number;
  type?: string;
  required?: boolean;
  step?: string;
  min?: string;
  max?: string;
  readOnly?: boolean;
}) {
  return (
    <label>
      {label}
      <input
        name={name}
        type={type}
        defaultValue={value}
        required={required}
        step={step}
        min={min}
        max={max}
        readOnly={readOnly}
      />
    </label>
  );
}
export function Select({
  label,
  name,
  value,
  options,
}: {
  label: string;
  name: string;
  value: string;
  options: readonly (string | { id: string; name: string })[];
}) {
  return (
    <label>
      {label}
      <select name={name} defaultValue={value}>
        {options.map((v) =>
          typeof v === "string" ? (
            <option key={v}>{v}</option>
          ) : (
            <option key={v.id} value={v.id}>
              {v.name}
            </option>
          ),
        )}
      </select>
    </label>
  );
}
export function Group({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="office-group">
      <h2>{title}</h2>
      <div className="office-fields">{children}</div>
    </section>
  );
}
export function today() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
