"use client";
import {
  useEffect,
  useRef,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { OfficeIcon } from "./OfficeIcon";
import { useOfficePreferences, updateView } from "./officePreferences";
type Column = readonly [string, string, ...unknown[]];
export function RegisterControls({
  section,
  title,
  columns,
  options,
  query,
  filter,
  children,
}: {
  section: string;
  title: string;
  columns: Column[];
  options: readonly string[];
  query: string;
  filter: string;
  children: ReactNode;
}) {
  const router = useRouter(),
    path = usePathname(),
    params = useSearchParams(),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined),
    [pending, start] = useTransition();
  const [search, setSearch] = useState(query),
    [lastQuery, setLastQuery] = useState(query);
  const [typing,setTyping]=useState(false);
  if (lastQuery !== query) {
    setLastQuery(query);
    if (!typing) setSearch(query);
  }
  const [chosen, setChosen] = useState(filter),
    [lastFilter, setLastFilter] = useState(filter);
  if (lastFilter !== filter) {
    setLastFilter(filter);
    setChosen(filter);
  }
  const prefs = useOfficePreferences(),
    dialog = useRef<HTMLDialogElement>(null);
  const hidden = Array.isArray(prefs.columns?.[section])
    ? prefs.columns[section]
    : [];
  const indices = columns
    .map(([key], i) => (i > 0 && hidden.includes(key) ? i + 1 : 0))
    .filter(Boolean);
  useEffect(() => () => clearTimeout(timer.current), []);
  function apply(q: string, f: string) {
    clearTimeout(timer.current);
    timer.current = undefined;
    setTyping(false);
    const next = new URLSearchParams(params.toString());
    next.delete("page");
    next.delete("result");
    if (q.trim()) next.set("q", q.trim());
    else next.delete("q");
    if (f) next.set("filter", f);
    else next.delete("filter");
    start(() => router.replace(path + "?" + next, { scroll: false }));
  }
  return (
    <div
      className="register-surface"
      data-register={section}
      data-pending={pending}
      aria-busy={pending}
    >
      {indices.length > 0 && (
        <style>
          {indices
            .map(
              (i) =>
                '[data-register="' +
                section +
                '"] tr > :nth-child(' +
                i +
                "){display:none}",
            )
            .join("\n")}
        </style>
      )}
      <form
        className="office-toolbar live-toolbar"
        onSubmit={(e) => {
          e.preventDefault();
          apply(search, chosen);
        }}
      >
        <div className="search-field">
          <OfficeIcon name="search" />
          <input
            type="search"
            aria-label={"Search " + title}
            placeholder={"Search " + title.toLowerCase()}
            value={search}
            onChange={(e) => {
              const q = e.target.value;
              setTyping(true);
              setSearch(q);
              clearTimeout(timer.current);
              timer.current = setTimeout(() => apply(q, chosen), 280);
            }}
          />
        </div>
        <select
          aria-label="Filter records"
          value={chosen}
          onChange={(e) => {
            setChosen(e.target.value);
            apply(search, e.target.value);
          }}
        >
          <option value="">All records</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        {(search || chosen) && (
          <button
            type="button"
            className="office-text"
            onClick={() => {
              setSearch("");
              setChosen("");
              apply("", "");
            }}
          >
            Clear
          </button>
        )}
        {columns.length > 0 && (
          <button
            className="columns-button office-secondary"
            type="button"
            onClick={() => dialog.current?.showModal()}
          >
            <OfficeIcon name="columns" />
            Columns
          </button>
        )}
      </form>
      <div className="register-results">{children}</div>
      <dialog
        className="office-dialog preferences-dialog"
        ref={dialog}
        aria-label="Visible columns"
      >
        <div className="dialog-head">
          <div>
            <h2>Visible columns</h2>
            <p>Choose the details shown in {title.toLowerCase()}.</p>
          </div>
          <button
            type="button"
            aria-label="Close columns"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        {columns.map(([key, label], i) => (
          <label key={key} className="setting-check">
            <input
              type="checkbox"
              disabled={i === 0}
              checked={i === 0 || !hidden.includes(key)}
              onChange={() =>
                updateView((p) => ({
                  ...p,
                  columns: {
                    ...p.columns,
                    [section]: hidden.includes(key)
                      ? hidden.filter((k) => k !== key)
                      : [...hidden, key],
                  },
                }))
              }
            />
            {label}
          </label>
        ))}
        <div className="dialog-actions">
          <button
            className="office-text"
            onClick={() =>
              updateView((p) => ({
                ...p,
                columns: { ...p.columns, [section]: [] },
              }))
            }
          >
            Show all
          </button>
          <button
            className="office-button"
            onClick={() => dialog.current?.close()}
          >
            Done
          </button>
        </div>
      </dialog>
    </div>
  );
}
