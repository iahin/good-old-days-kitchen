"use server";
import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireStaff } from "@/lib/kitchen/auth";
import { save, remove } from "@/lib/kitchen/manage";
import { advanceOrder } from "@/lib/kitchen/orders";
import { InputError } from "@/lib/kitchen/db";
import { isSection, type Section } from "@/lib/kitchen/sections";
import type { Result } from "@/lib/kitchen/model";

function failure(error: unknown): Result {
  if (error instanceof z.ZodError) {
    const issue = error.issues[0];
    const name =
      issue.path[0] === "copy"
        ? issue.path.slice(1).join("_")
        : String(issue.path[0] ?? "");
    return {
      field: name,
      error:
        (issue.path.length ? issue.path.join(" ") + " — " : "") + issue.message,
    };
  }
  if (error instanceof InputError) return { error: error.message };
  if (
    error &&
    typeof error === "object" &&
    "code" in error &&
    error.code === "23505"
  )
    return { error: "A record with that name already exists." };
  return { error: "The change could not be saved. Please try again." };
}
export async function change(
  section: Section,
  id: string | null,
  version: number,
  operation: "save" | "delete",
  _: Result,
  form: FormData,
): Promise<Result> {
  const staff = await requireStaff();
  if (!isSection(section)) return { error: "Unknown section." };
  let destination = "/admin/" + section;
  try {
    if (operation === "delete" && id !== null)
      await remove(section, id, version, staff.email);
    else if (operation === "save") {
      const saved = await save(section, id, version, form, staff.email);
      if (section === "orders" || section === "inventory")
        destination += "/" + (id ?? saved);
    } else return { error: "Unknown operation." };
  } catch (error) {
    return failure(error);
  }
  revalidatePath("/admin", "layout");
  if (section === "menu") revalidatePath("/", "layout");
  const parent = form.get("workflowParent");
  if (typeof parent === "string") {
    if (section === "accounting" && z.uuid().safeParse(parent).success)
      destination = "/admin/orders/" + parent;
    if (section === "stocktakes" && /^\d{1,9}$/.test(parent))
      destination = "/admin/inventory/" + parent;
    if (section === "menu" && z.uuid().safeParse(parent).success)
      destination = "/admin/orders/" + parent;
  }
  redirect(
    destination + "?result=" + (operation === "delete" ? "deleted" : "saved"),
  );
}

export async function advance(id: string, version: number): Promise<Result> {
  const staff = await requireStaff();
  if (!z.uuid().safeParse(id).success) return { error: "Invalid order." };
  try {
    await advanceOrder(id, version, staff.email);
  } catch (error) {
    return failure(error);
  }
  revalidatePath("/admin", "layout");
  redirect("/admin/orders/" + id + "?result=saved");
}

export async function advanceOnBoard(
  id: string,
  version: number,
): Promise<Result> {
  const staff = await requireStaff();
  if (!z.uuid().safeParse(id).success) return { error: "Invalid order." };
  try {
    await advanceOrder(id, version, staff.email);
  } catch (error) {
    return failure(error);
  }
  revalidatePath("/admin", "layout");
  return {};
}
