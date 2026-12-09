import "server-only";
import postgres from "postgres";
import { dictionaries } from "@/lib/i18n/catalog";
import { starterMenu } from "./seed.mjs";
import type { MenuItem } from "./model";

let client: ReturnType<typeof postgres> | undefined;
export function database() {
  if (!process.env.DATABASE_URL)
    throw new Error("Kitchen database has not been configured.");
  return (client ??= postgres(process.env.DATABASE_URL, {
    prepare: false,
    max: 2,
    idle_timeout: 20,
    connect_timeout: 8,
  }));
}
export async function publicMenu(): Promise<MenuItem[]> {
  if (!process.env.DATABASE_URL) return starterMenu(dictionaries) as MenuItem[];
  return database()<
    MenuItem[]
  >`select id,category,copy,image,price_cents,published,version from kitchen.menu
    where published and deleted_at is null order by id`;
}
export class InputError extends Error {}
export type Transaction = postgres.TransactionSql;
export async function allowAttempt(
  key: string,
  limit: number,
  seconds: number,
) {
  const sql = database();
  const [row] =
    await sql`insert into kitchen.rate_limits as r (key,attempts,expires_at) values
    (${key},1,now()+${seconds}*interval '1 second') on conflict(key) do update
    set attempts=case when r.expires_at<=now() then 1 else least(r.attempts+1,${limit + 1}) end,
    expires_at=case when r.expires_at<=now() then excluded.expires_at else r.expires_at end returning attempts`;
  return row.attempts <= limit;
}
