import { readFile } from "node:fs/promises";
import postgres from "postgres";
import { starterMenu } from "../lib/kitchen/seed.mjs";
import { hashPassword } from "../lib/kitchen/password.mjs";

if (!process.env.DATABASE_URL)
  throw new Error("Set DATABASE_URL for the kitchen database.");
const email = process.env.KITCHEN_STAFF_EMAIL?.trim().toLowerCase();
const password = process.env.KITCHEN_STAFF_PASSWORD;
if (
  (email || password) &&
  (!email?.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/) ||
    !password ||
    password.length < 14)
) {
  throw new Error(
    "Provide a staff email and a password of at least 14 characters, or omit both.",
  );
}
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });
try {
  const locales = {};
  for (const code of ["en", "tl", "pam"]) {
    locales[code] = JSON.parse(
      await readFile(
        new URL("../lib/i18n/locales/" + code + ".json", import.meta.url),
        "utf8",
      ),
    );
  }
  const schema = await readFile(
    new URL("../database/001-kitchen.sql", import.meta.url),
    "utf8",
  );
  const operations = await readFile(
    new URL("../database/002-operations.sql", import.meta.url),
    "utf8",
  );
  const ingredients = await readFile(
    new URL("../database/003-starter-ingredients.sql", import.meta.url),
    "utf8",
  );
  const payments = await readFile(
    new URL("../database/004-order-payments.sql", import.meta.url),
    "utf8",
  );
  const tracking = await readFile(
    new URL("../database/005-order-tracking.sql", import.meta.url),
    "utf8",
  );
  const media = await readFile(
    new URL("../database/006-media.sql", import.meta.url),
    "utf8",
  );
  const checkout = await readFile(
    new URL("../database/007-checkout-preview.sql", import.meta.url),
    "utf8",
  );
  await sql.begin(async (tx) => {
    await tx.unsafe(schema);
    await tx.unsafe(operations);
    await tx.unsafe(ingredients);
    await tx.unsafe(payments);
    await tx.unsafe(tracking);
    await tx.unsafe(media);
    await tx.unsafe(checkout);
    for (const dish of starterMenu(locales)) {
      await tx`insert into kitchen.menu (id,category,copy,image,published) values
        (${dish.id},${dish.category},${tx.json(dish.copy)},${dish.image},true) on conflict (id) do nothing`;
    }
    if (process.env.KITCHEN_PROTOTYPE === "1") {
      await tx`insert into kitchen.staff(email,password_hash) values ('prototype@example.invalid','disabled') on conflict (email) do nothing`;
    }
    if (email) {
      const hash = await hashPassword(password);
      const [staff] =
        await tx`insert into kitchen.staff(email,password_hash) values (${email},${hash})
        on conflict (email) do update set password_hash=excluded.password_hash returning id`;
      await tx`delete from kitchen.sessions where staff_id=${staff.id}`;
    }
  });
  console.log(
    "Kitchen schema and starter menu ready." +
      (email ? " Staff account provisioned." : ""),
  );
} finally {
  await sql.end();
}
