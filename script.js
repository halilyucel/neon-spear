(() => {
  "use strict";
  const key = "neon-spear-site.language";
  const valid = value => value === "tr" || value === "en";
  let saved;
  try { saved = localStorage.getItem(key); } catch (_) { /* Language switching also works without storage. */ }
  const requested = new URLSearchParams(window.location.search).get("lang");
  const primary = (navigator.languages?.[0] || navigator.language || "en").split(/[-_]/)[0].toLowerCase();
  const initial = valid(requested) ? requested : valid(saved) ? saved : primary === "tr" ? "tr" : "en";
  const links = [...document.querySelectorAll("a[data-site-link]")].map(link => ({link, base: link.getAttribute("href")}));
  function setLanguage(language, remember) {
    if (!valid(language)) return;
    document.documentElement.lang = language;
    document.documentElement.classList.replace("no-js", "js");
    document.title = document.body.dataset[`title${language === "tr" ? "Tr" : "En"}`];
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = document.body.dataset[`description${language === "tr" ? "Tr" : "En"}`];
    document.querySelectorAll("[data-select-language]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.selectLanguage === language));
    });
    document.querySelectorAll("[data-aria-tr]").forEach(element => {
      element.setAttribute("aria-label", element.dataset[language === "tr" ? "ariaTr" : "ariaEn"]);
    });
    links.forEach(({link, base}) => {
      const [path, fragment] = base.split("#");
      link.setAttribute("href", `${path}?lang=${language}${fragment ? `#${fragment}` : ""}`);
    });
    if (remember) {
      try { localStorage.setItem(key, language); } catch (_) { /* No tracking or storage requirement. */ }
      const url = new URL(window.location.href);
      url.searchParams.set("lang", language);
      try { history.replaceState(null, "", url); } catch (_) { /* file:// previews remain usable. */ }
    }
  }
  document.querySelectorAll("[data-select-language]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.selectLanguage, true));
  });
  setLanguage(initial, false);
})();
