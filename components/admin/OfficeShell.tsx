"use client";
import { useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useOfficePreferences, updateView, panels } from "./officePreferences";
import { OfficeIcon } from "./OfficeIcon";
import { isSection, sections } from "@/lib/kitchen/sections";
export function OfficeShell({
  rail,
  alerts,
  children,
}: {
  rail: ReactNode;
  alerts: ReactNode;
  children: ReactNode;
}) {
  const prefs = useOfficePreferences(),
    path = usePathname().split("/"),
    prefsDialog = useRef<HTMLDialogElement>(null),
    mobile = useRef<HTMLDialogElement>(null);
  const hidden = Array.isArray(prefs.hiddenPanels) ? prefs.hiddenPanels : [];
  return (
    <div
      className="office-shell"
      data-compact={!!prefs.compact}
      data-collapsed={!!prefs.rail}
      data-tone={prefs.tone ?? "wine"}
      data-hidden-panels={hidden.join(" ")}
    >
      <aside className="office-rail">
        {rail}
        <button
          type="button"
          className="rail-toggle"
          title={prefs.rail ? "Expand navigation" : "Collapse navigation"}
          aria-label={prefs.rail ? "Expand navigation" : "Collapse navigation"}
          onClick={() => updateView((v) => ({ ...v, rail: !v.rail }))}
        >
          <OfficeIcon name="rail" />
          <span>Collapse navigation</span>
        </button>
      </aside>
      <dialog
        ref={mobile}
        className="office-mobile-menu"
        aria-label="Workspace navigation"
      >
        <div
          className="mobile-rail"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) mobile.current?.close();
          }}
        >
          <button
            className="close-mobile"
            aria-label="Close navigation"
            onClick={() => mobile.current?.close()}
          >
            ×
          </button>
          {rail}
        </div>
      </dialog>
      <div className="office-body">
        <header className="office-top">
          <div className="office-location">
            <button
              className="mobile-toggle"
              aria-label="Open navigation"
              onClick={() => mobile.current?.showModal()}
            >
              <OfficeIcon name="bars" />
            </button>
            <span>Kitchen office</span>
            <span aria-hidden="true">/</span>
            <strong>
              {isSection(path[2] ?? "")
                ? sections[path[2] as keyof typeof sections].title
                : "Overview"}
            </strong>
          </div>
          <div className="office-top-actions">
            {alerts}
            <button
              type="button"
              className="view-settings"
              title="Customize workspace"
              aria-label="Customize workspace"
              onClick={() => prefsDialog.current?.showModal()}
            >
              <OfficeIcon name="tune" />
              <span>Customize</span>
            </button>
          </div>
        </header>
        <div className="office-content">{children}</div>
      </div>
      <dialog
        className="office-dialog preferences-dialog"
        ref={prefsDialog}
        aria-label="Customize workspace"
      >
        <div className="dialog-head">
          <div>
            <h2>Customize workspace</h2>
            <p>These settings are saved in this browser.</p>
          </div>
          <button
            aria-label="Close settings"
            onClick={() => prefsDialog.current?.close()}
          >
            ×
          </button>
        </div>
        <fieldset>
          <legend>Workspace accent</legend>
          <div className="pref-options">
            {["wine", "olive", "espresso"].map((tone) => (
              <button
                type="button"
                key={tone}
                aria-pressed={(prefs.tone ?? "wine") === tone}
                onClick={() => updateView((p) => ({ ...p, tone }))}
              >
                <i data-swatch={tone} />
                {tone}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Table spacing</legend>
          <div className="pref-options">
            {["Comfortable", "Compact"].map((label, i) => (
              <button
                key={label}
                type="button"
                aria-pressed={!!prefs.compact === !!i}
                onClick={() => updateView((p) => ({ ...p, compact: !!i }))}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Overview panels</legend>
          {panels.map(([id, label]) => (
            <label className="setting-check" key={id}>
              <input
                type="checkbox"
                checked={!hidden.includes(id)}
                onChange={() =>
                  updateView((p) => ({
                    ...p,
                    hiddenPanels: hidden.includes(id)
                      ? hidden.filter((x) => x !== id)
                      : [...hidden, id],
                  }))
                }
              />
              {label}
            </label>
          ))}
        </fieldset>
        <div className="dialog-actions">
          <button
            className="office-text"
            onClick={() => updateView(() => ({}))}
          >
            Restore defaults
          </button>
          <button
            className="office-button"
            onClick={() => prefsDialog.current?.close()}
          >
            Done
          </button>
        </div>
      </dialog>
    </div>
  );
}
