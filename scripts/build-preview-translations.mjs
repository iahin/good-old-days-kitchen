import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const html = await readFile(new URL("docs/index.html", root), "utf8");
const keys = new Set([...html.matchAll(/data-i18n(?:-alt)?="([^"]+)"/g)].map(match => match[1]));
for (const key of ["nav.language", "contact.inquiry", "preview.title", "cart.add", "cart.remove"]) keys.add(key);

const locales = {};
for (const code of ["en", "tl", "pam"]) {
  const file = new URL(`lib/i18n/locales/${code}.json`, root);
  const dictionary = JSON.parse(await readFile(file, "utf8"));
  const messages = {};
  for (const key of keys) {
    const value = key.split(".").reduce((node, part) => node?.[part], dictionary);
    if (typeof value !== "string") throw new Error(`Missing ${code} translation for ${key}`);
    messages[key] = value;
  }
  locales[code] = messages;
}

// A classic script also works when someone opens docs/index.html directly from disk.
const output = "// Generated from lib/i18n/locales by npm run preview:translations.\n" +
  `window.previewLocales = ${JSON.stringify(locales, null, 2)};\n`;
await writeFile(new URL("docs/preview-locales.js", root), output);
