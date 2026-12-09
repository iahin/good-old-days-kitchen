import en from "./locales/en.json";
import tl from "./locales/tl.json";
import pam from "./locales/pam.json";

export const LANGUAGES = [
  { code: "en", label: "EN", full: "English" },
  { code: "tl", label: "TL", full: "Tagalog" },
  { code: "pam", label: "PAM", full: "Kapampangan" },
] as const;

export type Lang = (typeof LANGUAGES)[number]["code"];
export type Dictionary = typeof en;

export const dictionaries: Record<Lang, Dictionary> = { en, tl, pam };

export function isLanguage(value: unknown): value is Lang {
  return LANGUAGES.some(({ code }) => code === value);
}
