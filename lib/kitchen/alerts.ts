import "server-only";
import { database } from "./db";
export async function orderCursor() {
  const [row] =
    await database()`select coalesce(max(id),0)::text as cursor from kitchen.order_events where status_after is not null or detail='Deleted order'`;
  return String(row.cursor);
}
