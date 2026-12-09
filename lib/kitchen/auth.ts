import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, randomBytes } from "node:crypto";
import { database } from "./db";

export const prototypeStaffEmail = "prototype@example.invalid";
export const prototypeMode = () => process.env.KITCHEN_PROTOTYPE === "1";

export const sessionName = "kitchen_staff";
export const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export async function clientBucket() {
  const h = await headers();
  return digest(h.get("x-nf-client-connection-ip") ?? "shared");
}
async function localTestAccess() {
  if (
    process.env.KITCHEN_LOCAL_TEST_ACCESS !== "1" ||
    !process.env.DATABASE_URL ||
    process.env.NETLIFY ||
    process.env.VERCEL
  )
    return false;
  const dbHost = new URL(process.env.DATABASE_URL).hostname;
  if (!["127.0.0.1", "localhost", "[::1]"].includes(dbHost)) return false;
  const h = await headers();
  return (
    /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(h.get("host") ?? "") &&
    !h.has("forwarded") &&
    (!h.has("x-forwarded-host") || h.get("x-forwarded-host") === h.get("host"))
  );
}
export const currentStaff = cache(
  async (): Promise<{ id: string; email: string } | null> => {
    if (await localTestAccess())
      return { id: "local-test", email: "Local test access" };
    const token = (await cookies()).get(sessionName)?.value;
    if (!process.env.DATABASE_URL || !token || !/^[a-f0-9]{64}$/.test(token))
      return null;
    const [staff] = await database()<
      { id: string; email: string }[]
    >`select s.id,s.email from kitchen.staff s
    join kitchen.sessions k on k.staff_id=s.id where k.token_hash=${digest(token)} and k.expires_at>now()`;
    if (staff?.email === prototypeStaffEmail && !prototypeMode()) return null;
    return staff ?? null;
  },
);
export async function requireStaff() {
  const staff = await currentStaff();
  if (!staff) redirect("/admin/sign-in");
  return staff;
}
export async function startSession(staffId: string) {
  const token = randomBytes(32).toString("hex");
  const sql = database();
  await sql.begin(async (tx) => {
    await tx`delete from kitchen.sessions where expires_at<=now()`;
    await tx`delete from kitchen.rate_limits where expires_at<=now()`;
    await tx`insert into kitchen.sessions(token_hash,staff_id,expires_at) values
      (${digest(token)},${staffId},now()+interval '8 hours')`;
  });
  const h = await headers();
  const loopback = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(
    h.get("host") ?? "",
  );
  (await cookies()).set(sessionName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !loopback,
    path: "/",
    maxAge: 28800,
  });
}
