import { statuses, type Status } from "@/lib/kitchen/model";

export function OrderProgress({
  status,
  reached,
  labels,
  label,
}: {
  status: Status;
  reached: Status[];
  labels?: Record<Status, string>;
  label: string;
}) {
  const current = statuses.indexOf(status);
  const steps = statuses.filter(
    (step, index) =>
      step === status ||
      (index < current && reached.includes(step)) ||
      (index > current && step !== "Cancelled"),
  );

  return (
    <ol className="order-progress" aria-label={label}>
      {steps.map((step) => {
        const active = step === status;
        const done = statuses.indexOf(step) < current;
        return (
          <li
            key={step}
            aria-current={active ? "step" : undefined}
            data-state={active ? "current" : done ? "done" : "upcoming"}
            data-cancelled={step === "Cancelled" || undefined}
          >
            <span className="progress-dot" aria-hidden="true">
              {done ? "✓" : active && step === "Cancelled" ? "×" : ""}
            </span>
            <span>{labels?.[step] ?? step}</span>
          </li>
        );
      })}
    </ol>
  );
}
