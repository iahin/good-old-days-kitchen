import { SaveNotice } from "@/components/admin/SaveNotice";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/kitchen/auth";
import { isSection } from "@/lib/kitchen/sections";
import { MenuEditor } from "@/components/admin/MenuEditor";
import { OrderEditor } from "@/components/admin/OrderEditor";
import {
  IngredientEditor,
  StockEditor,
  LedgerEditor,
} from "@/components/admin/OperationsEditor";
import { z } from "zod";
const editors = {
  menu: MenuEditor,
  orders: OrderEditor,
  inventory: IngredientEditor,
  stocktakes: StockEditor,
  accounting: LedgerEditor,
};
export default async function RecordPage({
  params,
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  params: Promise<{ section: string; id: string }>;
}) {
  await requireStaff();
  const { section, id } = await params;
  if (!isSection(section)) notFound();
  if (
    id !== "new" &&
    (section === "orders"
      ? !z.uuid().safeParse(id).success
      : !/^\d{1,10}$/.test(id) || Number(id) > 2147483647)
  )
    notFound();
  const query = await searchParams;
  const order =
    typeof query.order === "string" && z.uuid().safeParse(query.order).success
      ? query.order
      : undefined;
  const ingredient =
    typeof query.ingredient === "string" && /^\d{1,9}$/.test(query.ingredient)
      ? Number(query.ingredient)
      : undefined;
  const Form = editors[section];
  return (
    <>
      <SaveNotice result={query.result} />
      <Form
        key={id}
        id={id === "new" ? null : id}
        order={order}
        ingredient={ingredient}
        delivery={query.kind === "Delivery"}
      />
    </>
  );
}
