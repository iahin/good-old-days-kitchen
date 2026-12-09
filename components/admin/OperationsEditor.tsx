import Link from "next/link";
import { notFound } from "next/navigation";
import { paymentSummary } from "@/lib/kitchen/workflows";
import { database } from "@/lib/kitchen/db";
import { units } from "@/lib/kitchen/sections";
import { ref } from "@/lib/kitchen/model";
import { Field, Group, Select, today } from "./RecordFields";
import { Editor } from "./Editor";

export async function IngredientEditor({ id }: { id: string | null }) {
  const sql = database(),
    [i] = id
      ? await sql`select * from kitchen.stock_balance where id=${id} and deleted_at is null`
      : [];
  if (id && !i) notFound();
  const movements = i
    ? await sql`select id,kind,qty,at from kitchen.stock_moves where ingredient_id=${i.id} and deleted_at is null order by id desc limit 8`
    : [];
  return (
    <Editor section="inventory" id={id} version={i?.version} title={i?.name}>
      <Group title="Ingredient & replenishment">
        <Field label="Ingredient name" name="name" value={i?.name} required />
        {i ? (
          <Field label="Stock unit" name="unit" value={i.unit} readOnly />
        ) : (
          <Select label="Stock unit" name="unit" value="kg" options={units} />
        )}
        <Field
          label="Reorder at or below"
          name="reorder_level"
          type="number"
          min="0"
          step=".001"
          required
          value={i?.reorder_level ?? 0}
        />
        <Field
          label="Restock target"
          name="target"
          type="number"
          min="0"
          step=".001"
          required
          value={i?.target ?? 0}
        />
      </Group>
      {i && (
        <section className="office-group">
          <h2>Stock position</h2>
          <dl className="workflow-totals">
            {[
              ["On hand", i.on_hand],
              ["Reserved", i.reserved],
              ["To buy", i.restock],
            ].map(([label, qty]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {Number(qty)} {i.unit}
                </dd>
              </div>
            ))}
          </dl>
          <div className="workflow-bar">
            <Link
              className="office-secondary"
              href={"/admin/stocktakes/new?ingredient=" + i.id}
            >
              Record count
            </Link>
            <Link
              className="office-secondary"
              href={
                "/admin/stocktakes/new?ingredient=" + i.id + "&kind=Delivery"
              }
            >
              Receive delivery
            </Link>
          </div>
          {movements.map((m) => (
            <Link
              key={m.id}
              className="workflow-row"
              href={"/admin/stocktakes/" + m.id + "?ingredient=" + i.id}
            >
              <span>
                {m.kind}
                <small>
                  {new Date(m.at).toLocaleDateString("en-PH", {
                    timeZone: "Asia/Manila",
                  })}
                </small>
              </span>
              <strong>
                {Number(m.qty)} {i.unit}
              </strong>
            </Link>
          ))}
        </section>
      )}
    </Editor>
  );
}
export async function StockEditor({
  id,
  ingredient,
  delivery = false,
}: {
  id: string | null;
  ingredient?: number;
  delivery?: boolean;
}) {
  const sql = database(),
    [entry] = id
      ? await sql`select m.*,i.name,i.unit,o.deleted_at as order_archived from kitchen.stock_moves m join kitchen.ingredients i on i.id=m.ingredient_id left join kitchen.orders o on o.id=m.order_id where m.id=${id} and m.deleted_at is null`
      : [];
  if (id && !entry) notFound();
  if (entry?.kind === "Service")
    return (
      <section className="office-card office-history">
        <Link
          href={
            ingredient === entry.ingredient_id
              ? "/admin/inventory/" + ingredient
              : "/admin/stocktakes"
          }
        >
          ← {ingredient === entry.ingredient_id ? entry.name : "Stock journal"}
        </Link>
        <h1>Service usage</h1>
        <p>
          {Number(entry.qty)} {entry.unit} · {entry.name}
        </p>
        <p>
          {entry.actor} ·{" "}
          {new Date(entry.at).toLocaleString("en-PH", {
            timeZone: "Asia/Manila",
          })}
        </p>
        {entry.order_archived ? (
          <p>Archived order {ref(entry.order_id)}</p>
        ) : (
          <Link href={"/admin/orders/" + entry.order_id}>
            Order {ref(entry.order_id)}
          </Link>
        )}
      </section>
    );
  const ingredients =
    await sql`select id,name,unit,restock,on_hand from kitchen.stock_balance where deleted_at is null order by name`;
  const selected = ingredients.find((i) => i.id === ingredient);
  if (
    ingredient &&
    (!selected || (entry && entry.ingredient_id !== ingredient))
  )
    notFound();
  return (
    <Editor
      parent={
        selected
          ? {
              id: String(selected.id),
              href: "/admin/inventory/" + selected.id,
              label: selected.name,
            }
          : undefined
      }
      section="stocktakes"
      id={id}
      version={entry?.version}
      title={entry?.name}
    >
      <Group title="Stock movement">
        {entry || selected ? (
          <>
            <input
              type="hidden"
              name="ingredient_id"
              value={entry?.ingredient_id ?? selected?.id}
            />
            <p>
              {entry?.name ?? selected?.name} ({entry?.unit ?? selected?.unit})
            </p>
          </>
        ) : (
          <Select
            label="Ingredient"
            name="ingredient_id"
            value={String(ingredients[0]?.id ?? "")}
            options={ingredients.map((i) => ({
              id: String(i.id),
              name: i.name + " (" + i.unit + ")",
            }))}
          />
        )}
        <Select
          label="Movement"
          name="kind"
          value={entry?.kind ?? (delivery ? "Delivery" : "Count")}
          options={["Count", "Delivery"]}
        />
        <Field
          name="qty"
          type="number"
          min="0"
          step=".001"
          label="Quantity in stock units"
          required
          value={
            entry?.qty ??
            (delivery && Number(selected?.restock) > 0
              ? Number(selected?.restock)
              : "")
          }
        />
        <Field name="note" label="Note or supplier" value={entry?.note} />
      </Group>
      <p>
        A count sets the physical balance at the time of entry. A delivery adds
        to it. Corrections retain the original position in the journal.
      </p>
      {!ingredients.length && (
        <Link href="/admin/inventory/new">Add your first ingredient →</Link>
      )}
    </Editor>
  );
}
export async function LedgerEditor({
  id,
  order,
}: {
  id: string | null;
  order?: string;
}) {
  const sql = database(),
    [entry] = id
      ? await sql`select *,posted::text as posted from kitchen.ledger where id=${id} and deleted_at is null`
      : [];
  if (id && !entry) notFound();
  const summary = order ? await paymentSummary(order) : null;
  if (order && (!summary || (entry && entry.order_id !== order))) notFound();
  return (
    <Editor
      parent={
        order
          ? { id: order, href: "/admin/orders/" + order, label: ref(order) }
          : undefined
      }
      section="accounting"
      id={id}
      version={entry?.version}
      title={entry?.description}
    >
      <Group title="Cash transaction">
        <Select
          label="Transaction type"
          name="direction"
          value={
            entry?.is_refund
              ? "Customer refund"
              : (entry?.direction ?? "Income")
          }
          options={["Income", "Expense", "Customer refund"]}
        />
        <Field
          label="Date"
          type="date"
          name="posted"
          value={entry?.posted ?? today()}
          required
        />
        <Field
          label="Amount (PHP)"
          name="amount"
          type="number"
          min=".01"
          step=".01"
          required
          value={
            entry
              ? Number(entry.amount_cents) / 100
              : summary?.balance && summary.balance > 0
                ? summary.balance / 100
                : ""
          }
        />
        <Field
          label="Category"
          name="category"
          required
          value={entry?.category ?? (order ? "Catering" : "")}
        />
        <Field
          label="Description"
          name="description"
          required
          value={
            entry?.description ??
            (summary ? "Payment from " + summary.customer : "")
          }
        />
        {order ? (
          <>
            <input name="order_id" type="hidden" value={order} />
            <p>
              Order {ref(order)} · {summary?.customer}
            </p>
          </>
        ) : (
          <Field
            label="Order reference (optional)"
            name="order_id"
            value={entry?.order_id ? ref(entry.order_id) : ""}
          />
        )}
      </Group>
    </Editor>
  );
}
