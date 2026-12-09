import Link from "next/link";
import { database } from "@/lib/kitchen/db";
import { statuses } from "@/lib/kitchen/model";
export async function OrderStages({
  filter,
  query,
}: {
  filter: string;
  query: string;
}) {
  const rows =
    await database()`select status,count(*)::int as total from kitchen.orders where deleted_at is null group by status`;
  return (
    <nav aria-label="Order stages" className="order-stages">
      {["All", ...statuses].map((label) => {
        const current = (label === "All" && !filter) || label === filter;
        const count =
          label === "All"
            ? rows.reduce((n, r) => n + r.total, 0)
            : (rows.find((r) => r.status === label)?.total ?? 0);
        const params = new URLSearchParams();
        if (label !== "All") params.set("filter", label);
        if (query) params.set("q", query);
        return (
          <Link
            key={label}
            aria-current={current ? "page" : undefined}
            href={"/admin/orders?" + params}
          >
            {label}
            <strong>{count}</strong>
          </Link>
        );
      })}
    </nav>
  );
}
