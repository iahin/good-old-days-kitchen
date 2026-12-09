(() => {
  const control = document.querySelector(".language-switch");
  const catalog = window.previewLocales;
  const transition = window.createLanguageTransition();
  const storageKey = "gooddays-lang";
  const selector = control.querySelector("select");

  function select(code) {
    if (!Object.hasOwn(catalog, code)) return;
    const t = catalog[code];
    document.documentElement.lang = code;
    document.title = "Good Old Days by Jason's Kitchen — " + t["preview.title"];
    control.dataset.language = code;
    selector.setAttribute("aria-label", t["nav.language"]);
    selector.value = code;
    control.querySelector("span").textContent = code.toUpperCase();
    for (const el of document.querySelectorAll("[data-i18n]")) {
      const value = t[el.dataset.i18n];
      el.textContent = el.dataset.i18n === "hero.quote" ? "“" + value + "”" : value;
    }
    for (const image of document.querySelectorAll("[data-i18n-alt]")) image.alt = t[image.dataset.i18nAlt];
    for (const link of document.querySelectorAll('a[href^="https://wa.me/"]')) {
      const url = new URL(link.href);
      url.searchParams.set("text", t["contact.inquiry"]);
      link.href = url.toString();
    }
    document.dispatchEvent(new Event("preview-language-change"));
  }

  let initial = "en";
  try { initial = localStorage.getItem(storageKey) || initial; } catch { /* Storage is optional. */ }
  select(Object.hasOwn(catalog, initial) ? initial : "en");
  selector.addEventListener("change", () => {
    const code=selector.value;
    void transition(code, control.dataset.language, () => {
      select(code);
      try { localStorage.setItem(storageKey,code); } catch { /* Storage is optional. */ }
    });
  });
})();
