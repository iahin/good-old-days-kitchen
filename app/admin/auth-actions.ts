"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { database, allowAttempt } from "@/lib/kitchen/db";
import {
  currentStaff,
  prototypeMode,
  prototypeStaffEmail,
  digest,
  clientBucket,
  sessionName,
  startSession,
} from "@/lib/kitchen/auth";
import { checkPassword } from "@/lib/kitchen/password.mjs";
import type { Result } from "@/lib/kitchen/model";

export async function enterPrototype(): Promise<Result> {
  if (!prototypeMode() || !process.env.DATABASE_URL)
    return { error: "The prototype is unavailable." };
  if (!(await allowAttempt("prototype:" + (await clientBucket()), 80, 900)))
    return { error: "Try again in 15 minutes." };
  const [staff] =
    await database()`select id from kitchen.staff where email=${prototypeStaffEmail} and password_hash='disabled'`;
  if (!staff) return { error: "The prototype workspace has not been set up." };
  await startSession(staff.id);
  redirect("/admin");
}

export async function signIn(_: Result, form: FormData): Promise<Result> {
  if (!process.env.DATABASE_URL)
    return { error: "Staff access requires a configured kitchen database." };
  const email = String(form.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(form.get("password") ?? "");
  if (
    email === prototypeStaffEmail ||
    !email ||
    email.length > 254 ||
    !password ||
    password.length > 512
  )
    return { error: "Enter your staff email and password." };
  try {
    const allowed = await Promise.all([
      allowAttempt("login-ip:" + (await clientBucket()), 80, 900),
      allowAttempt("login:" + digest(email), 12, 900),
    ]);
    if (allowed.includes(false))
      return { error: "Too many sign-in attempts. Try again in 15 minutes." };
    const [staff] =
      await database()`select id,password_hash from kitchen.staff where email=${email}`;
    const valid = await checkPassword(
      password,
      staff?.password_hash ?? "0".repeat(32) + ":" + "0".repeat(128),
    );
    if (!staff || !valid)
      return { error: "The email or password is incorrect." };
    await startSession(staff.id);
  } catch {
    return {
      error: "Staff sign-in is temporarily unavailable. Try again shortly.",
    };
  }
  redirect("/admin");
}
export async function signOut() {
  const jar = await cookies();
  const token = jar.get(sessionName)?.value;
  if (token && (await currentStaff()))
    await database()`delete from kitchen.sessions where token_hash=${digest(token)}`;
  jar.delete(sessionName);
  redirect("/admin/sign-in");
}
