// Yalumy shared shell: one responsive header on every page.
(() => {
  const script = document.currentScript;
  const root = new URL("../", script.src).href;
  const path = location.pathname;
  const styleHref = new URL("svt-floral.css", new URL("../assets/", script.src)).href;
  if (!document.querySelector('link[data-yalumy-theme]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = styleHref; css.dataset.yalumyTheme = "true";
    document.head.appendChild(css);
  }
  // Remove legacy navigation bars before adding the single shared header.
  document.querySelectorAll(".navbar,.site-header,.topbar,.focus-header,.relax-header,.yalumy-bottom-nav")
    .forEach(el => el.remove());
  if (document.querySelector(".yalumy-shared-header")) return;

  const languageButton = document.getElementById("langToggle") || document.getElementById("yalumyLanguageToggle");
  const oldActions = document.querySelector(".header-actions");
  const header = document.createElement("header");
  header.className = "yalumy-shared-header";
  const brand = document.createElement("a");
  brand.className = "yalumy-shared-brand"; brand.href = new URL("index.html", root).href;
  const logo = document.createElement("img"); logo.src = new URL("assets/images/favicon.png", root).href; logo.alt = "";
  const name = document.createElement("span"); name.textContent = "Yalumy";
  brand.append(logo, name);
  const nav = document.createElement("nav");
  nav.className = "yalumy-shared-nav"; nav.setAttribute("aria-label", "Main navigation");
  const links = [
    ["Home", "index.html", path.endsWith("/index.html") && !/\/(courses|lessons|focus|relax)\//.test(path)],
    ["SVT Lessons", "courses/index.html", /\/(courses|lessons|flashcards|games)\//.test(path)],
    ["Board", "board/index.html", /\\/board\\//.test(path)],
    ["Focus", "focus/index.html", /\/focus\//.test(path)],
    ["Breathe", "relax/index.html", /\/relax\//.test(path)]
  ];
  links.forEach(([label, href, active]) => {
    const a = document.createElement("a"); a.href = new URL(href, root).href; a.textContent = label;
    if (active) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });
  header.append(brand, nav);
  if (languageButton) { languageButton.classList.add("yalumy-header-language"); header.append(languageButton); }
  if (oldActions) header.append(oldActions);
  document.body.insertBefore(header, document.body.firstChild);
  document.body.classList.add("yalumy-shell-active");
})();