"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { createLanguageTransition } from "@/docs/language-motion.js";
import { dictionaries, isLanguage, type Dictionary, type Lang } from "./catalog";

const storageKey = "gooddays-lang";
const changeEvent = "gooddays-language-change";
let unsavedLanguage: Lang | null = null;

function readLanguage(): Lang {
  if (unsavedLanguage) return unsavedLanguage;
  try {
    const stored = localStorage.getItem(storageKey);
    return isLanguage(stored) ? stored : "en";
  } catch {
    return "en";
  }
}

const transition = createLanguageTransition();

function saveLanguage(lang: Lang) {
  try {
    localStorage.setItem(storageKey, lang);
    unsavedLanguage = null;
  } catch {
    unsavedLanguage = lang;
  }
  window.dispatchEvent(new Event(changeEvent));
}

function setLang(lang: Lang) {
  void transition(lang, readLanguage(), () => {
    flushSync(() => saveLanguage(lang));
  });
}

function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("storage", listener);
  };
}

const LanguageContext = createContext<{ lang: Lang; setLang: typeof setLang; t: Dictionary } | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLanguage, () => "en" as const);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dictionaries[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}
