import { currentStaff } from "@/lib/kitchen/auth";
import { database } from "@/lib/kitchen/db";
export async function GET(request: Request) {
  const headers = { "Cache-Control": "private, no-store" };
  if (!(await currentStaff()))
    return Response.json({}, { status: 401, headers });
  const params = new URL(request.url).searchParams;
  if (params.get("recent") === "1") {
    const rows =
      await database()`select id,customer,created_at as at from kitchen.orders where deleted_at is null order by created_at desc,id limit 8`;
    return Response.json({ rows }, { headers });
  }
  const after = params.get("after") ?? "";
  if (!/^\d{1,18}$/.test(after))
    return Response.json({}, { status: 400, headers });
  const rows =
    await database()`select e.id::text as cursor,o.id, (e.detail like 'Created%' and o.deleted_at is null) as created from kitchen.order_events e join kitchen.orders o on o.id=e.order_id
  where e.id>${after} and (e.status_after is not null or e.detail='Deleted order') order by e.id limit 50`;
  return Response.json({ rows }, { headers });
}
