"use client";
import { useState } from "react";
type Entry = { id: number; qty: number };
type Option = { id: number; name: string };
export function LinesEditor({
  name,
  options,
  initial = [],
  suggested = [],
  recipe = false,
}: {
  name: string;
  options: Option[];
  initial?: Entry[];
  suggested?: number[];
  recipe?: boolean;
}) {
  const [rows, setRows] = useState(
    initial.map((row) => ({ id: row.id, qty: String(row.qty) })),
  );
  const remaining = options.filter(
    (opt) => !rows.some((row) => row.id === opt.id),
  );
  return (
    <section className="office-lines">
      <h3>{recipe ? "Ingredients per menu unit" : "Order items"}</h3>
      {recipe && (
        <p>Enter the amount used for one ordered unit of this dish.</p>
      )}
      <input
        type="hidden"
        name={name}
        value={JSON.stringify(
          rows.map((row) => ({ id: row.id, qty: Number(row.qty) })),
        )}
      />
      {rows.map((row, index) => (
        <div key={row.id} className="office-line">
          <label>
            {recipe ? "Ingredient" : "Dish"}
            <select
              value={row.id}
              onChange={(e) =>
                setRows(
                  rows.map((r, i) =>
                    i === index ? { ...r, id: Number(e.target.value) } : r,
                  ),
                )
              }
            >
              {options
                .filter((opt) => opt.id === row.id || remaining.includes(opt))
                .map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Quantity
            <input
              type="number"
              min={recipe ? ".001" : "1"}
              step={recipe ? ".001" : "1"}
              max={recipe ? 1000000 : 999}
              required
              value={row.qty}
              onChange={(e) =>
                setRows(
                  rows.map((r, i) =>
                    i === index ? { ...r, qty: e.target.value } : r,
                  ),
                )
              }
            />
          </label>
          <button
            type="button"
            aria-label={"Remove " + options.find((o) => o.id === row.id)?.name}
            onClick={() => setRows(rows.filter((_, i) => i !== index))}
          >
            Remove
          </button>
        </div>
      ))}
      <div className="form-actions line-actions">
        {recipe && !rows.length && suggested.length > 0 && (
          <button
            className="office-secondary"
            type="button"
            onClick={() => setRows(suggested.map((id) => ({ id, qty: "" })))}
          >
            Use starter ingredients
          </button>
        )}
        {remaining.length > 0 && (
          <button
            className="office-secondary"
            type="button"
            onClick={() =>
              setRows([...rows, { id: remaining[0].id, qty: "1" }])
            }
          >
            {recipe ? "Add ingredient" : "Add dish"}
          </button>
        )}
      </div>
      {!options.length && (
        <p>
          {recipe
            ? "Add an ingredient in Ingredients to build a recipe."
            : "Publish a dish in Menu before creating an order."}
        </p>
      )}
    </section>
  );
}
