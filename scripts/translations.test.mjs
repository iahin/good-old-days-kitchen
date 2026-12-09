import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function readLocale(code) {
  const path = new URL(`../lib/i18n/locales/${code}.json`, import.meta.url);
  return JSON.parse(await readFile(path, "utf8"));
}

// Array indices matter because the menu photos and saved cart refer to dish positions.
function messages(node, path = []) {
  if (typeof node === "string") {
    assert.ok(node.trim(), `Empty message at ${path.join(".")}`);
    return [[path.join("."), (node.match(/\{\w+\}/g) ?? []).sort()]];
  }
  return Object.entries(node).flatMap(([key, child]) => messages(child, [...path, key]));
}

const source = Object.fromEntries(messages(await readLocale("en")));
for (const code of ["tl", "pam"]) {
  test(`${code} has every English message, list entry and placeholder`, async () => {
    const translated = Object.fromEntries(messages(await readLocale(code)));
    assert.deepEqual(translated, source);
  });
}
