import { database } from "@/lib/kitchen/db";
import { price } from "@/lib/kitchen/model";
export async function CashTotals() {
  const [row] =
    await database()`select coalesce(sum(amount_cents) filter(where direction='Income'),0) as income,
 coalesce(sum(amount_cents) filter(where direction='Expense'),0) as expense from kitchen.ledger where deleted_at is null
 and posted between date_trunc('month',now() at time zone 'Asia/Manila')::date and (now() at time zone 'Asia/Manila')::date`;
  const income = Number(row.income),
    expense = Number(row.expense);
  return (
    <section className="office-metrics" aria-label="Month to date cash totals">
      {[
        ["Cash received", income],
        ["Cash paid", expense],
        ["Net cash flow", income - expense],
      ].map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <strong>{price(Number(value))}</strong>
          <small>Month to date</small>
        </div>
      ))}
    </section>
  );
}
