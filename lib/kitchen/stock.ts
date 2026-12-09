import "server-only";
import type { Line } from "./model";
import type { Transaction } from "./db";

export async function withRecipes(
  tx: Transaction,
  lines: Line[],
  status: string,
  keepEmptySnapshots = false,
) {
  if (!["Confirmed", "Preparing", "Completed"].includes(status)) return lines;
  const needsRecipe = (line: Line) =>
    line.recipe === undefined ||
    (!keepEmptySnapshots && line.recipe.length === 0);
  const missing = lines.filter(needsRecipe);
  if (!missing.length) return lines;
  const ingredients = await tx<
    { menu_id: number; id: number; qty: string }[]
  >`select menu_id,ingredient_id as id,qty from kitchen.recipe
    where menu_id in ${tx(missing.map((line) => line.id))} order by ingredient_id`;
  return lines.map((line) => ({
    ...line,
    recipe: !needsRecipe(line)
      ? line.recipe
      : ingredients
          .filter((row) => row.menu_id === line.id)
          .map(({ id, qty }) => ({ id, qty: Number(qty) })),
  }));
}

// A completed order consumes its saved recipe. Changes record only the difference.
export async function recordUsage(
  tx: Transaction,
  id: string,
  before: Line[],
  after: Line[],
  actor: string,
) {
  const amounts = new Map<number, number>();
  for (const [lines, sign] of [
    [before, 1],
    [after, -1],
  ] as const) {
    for (const line of lines)
      for (const part of line.recipe ?? []) {
        amounts.set(
          part.id,
          (amounts.get(part.id) ?? 0) +
            sign * Math.round(part.qty * 1000) * line.qty,
        );
      }
  }
  for (const [ingredient, delta] of [...amounts].sort((a, b) => a[0] - b[0])) {
    if (!delta) continue;
    await tx`select id from kitchen.ingredients where id=${ingredient} for update`;
    await tx`insert into kitchen.stock_moves(ingredient_id,kind,qty,actor,order_id,note)
      values(${ingredient},'Service',${delta / 1000},${actor},${id},'Completed order adjustment')`;
  }
}
