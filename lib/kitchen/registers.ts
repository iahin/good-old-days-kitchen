import "server-only";
import { database } from "./db";
import { statuses } from "./model";
import { type Section } from "./sections";

type Column = [
  key: string,
  label: string,
  format?: "money" | "number" | "date" | "datetime" | "badge",
];
type Register = {
  query: string;
  columns: Column[];
  filter: string;
  options: readonly string[];
  sort: string;
  descending?: boolean;
  search: string[];
  specialFilters?: Record<string, string>;
};
const registers: Record<Section, Register> = {
  orders: {
    query: `select id, 'GD-'||upper(left(id::text,8)) as reference, customer,contact,event_date::text as service,status,quote_cents as quote, created_at,coalesce((select e.at from kitchen.order_events e where e.order_id=o.id and e.status_after is not null order by e.id desc limit 1),o.created_at) as updated from kitchen.orders o where deleted_at is null`,
    columns: [
      ["reference", "Order"],
      ["customer", "Customer"],
      ["service", "Service date", "date"],
      ["status", "Status", "badge"],
      ["updated", "Stage updated", "datetime"],
      ["quote", "Quote", "money"],
    ],
    filter: "status",
    options: [...statuses, "In service"],
    specialFilters: { "In service": "status in ('Confirmed','Preparing')" },
    sort: "created_at",
    descending: true,
    search: ["reference", "customer", "contact"],
  },
  menu: {
    query: `select id,copy->'en'->>'name' as dish,case category when 'mains' then 'Mains' else 'Sides' end as category,price_cents as price, case when published then 'Published' else 'Draft' end as visibility,(select count(*) from kitchen.recipe r where r.menu_id=m.id) as ingredients from kitchen.menu m where deleted_at is null`,
    columns: [
      ["dish", "Dish"],
      ["category", "Section"],
      ["price", "Price", "money"],
      ["ingredients", "Ingredients", "number"],
      ["visibility", "Visibility", "badge"],
    ],
    filter: "visibility",
    options: ["Published", "Draft", "Missing recipe"],
    specialFilters: {
      "Missing recipe": "visibility='Published' and ingredients=0",
    },
    sort: "dish",
    search: ["dish", "category"],
  },
  inventory: {
    query: `select id,name,unit,target,on_hand,reserved,available,restock,exists(select 1 from kitchen.stock_moves s where s.ingredient_id=b.id and s.kind='Count' and s.deleted_at is null) as counted,case when available<0 or (target>0 and available<=reorder_level) then 'Reorder' when target=0 then 'Set target' else 'In stock' end as state from kitchen.stock_balance b where deleted_at is null`,
    columns: [
      ["name", "Ingredient"],
      ["unit", "Unit"],
      ["on_hand", "On hand", "number"],
      ["reserved", "Reserved", "number"],
      ["available", "Available", "number"],
      ["restock", "Buy", "number"],
      ["state", "Stock", "badge"],
    ],
    filter: "state",
    options: ["Reorder", "In stock", "Set target", "Needs count"],
    specialFilters: { "Needs count": "not counted", "Set target": "target=0" },
    sort: "name",
    search: ["name", "unit"],
  },
  stocktakes: {
    query: `select m.id,i.name as ingredient,m.kind,m.qty,i.unit,m.at as recorded,m.note,m.actor from kitchen.stock_moves m join kitchen.ingredients i on i.id=m.ingredient_id where m.deleted_at is null`,
    columns: [
      ["ingredient", "Ingredient"],
      ["kind", "Movement", "badge"],
      ["qty", "Quantity", "number"],
      ["unit", "Unit"],
      ["recorded", "Recorded", "date"],
      ["note", "Note"],
    ],
    filter: "kind",
    options: ["Count", "Delivery", "Service"],
    sort: "recorded",
    descending: true,
    search: ["ingredient", "note", "actor"],
  },
  accounting: {
    query: `select id,posted::text as posted,case when is_refund then 'Customer refund' else direction end as direction,category,description,order_id::text as full_reference,amount_cents as amount,case when order_id is not null then 'GD-'||upper(left(order_id::text,8)) end as reference from kitchen.ledger where deleted_at is null`,
    columns: [
      ["description", "Description"],
      ["posted", "Date", "date"],
      ["direction", "Type", "badge"],
      ["category", "Category"],
      ["amount", "Amount", "money"],
      ["reference", "Order"],
    ],
    filter: "direction",
    options: ["Income", "Expense", "Customer refund"],
    sort: "posted",
    descending: true,
    search: ["description", "category", "reference", "full_reference"],
  },
};
export type Params = Record<string, string | string[] | undefined>;
const param = (value: Params[string]) =>
  typeof value === "string" ? value : "";
export async function register(section: Section, params: Params) {
  const spec = registers[section],
    sql = database();
  const q = param(params.q).trim().slice(0, 120);
  const filter = spec.options.includes(param(params.filter))
    ? param(params.filter)
    : "";
  const sort = spec.columns.some(([key]) => key === params.sort)
    ? String(params.sort)
    : spec.sort;
  const descending =
    params.dir === "desc" ||
    (params.dir !== "asc" && spec.descending === true && sort === spec.sort);
  const requested = Math.max(
    1,
    Math.min(100000, parseInt(param(params.page), 10) || 1),
  );
  const pattern = "%" + q.replace(/[\\%_]/g, "\\$&") + "%";
  const condition = spec.specialFilters?.[filter];
  const scope = condition
    ? sql.unsafe(condition)
    : sql`(${filter}='' or ${sql(spec.filter)}=${filter})`;
  const where = sql`where ${scope} and concat_ws(' ',${sql(spec.search)}) ilike ${pattern}`;
  // Query definitions, identifiers and sort direction originate in the section registry.
  const source = sql.unsafe(spec.query);
  const [summary] =
    await sql`select count(*) as total from (${source}) records ${where}`;
  const total = Number(summary.total),
    pages = Math.max(1, Math.ceil(total / 25)),
    page = Math.min(pages, requested);
  const rows =
    await sql`select * from (${source}) records ${where} order by ${sql(sort)} ${descending ? sql`desc` : sql`asc`} nulls last,id limit 25 offset ${(page - 1) * 25}`;
  return {
    columns: spec.columns,
    options: spec.options,
    q,
    filter,
    sort,
    descending,
    rows,
    total,
    page,
    pages,
  };
}
