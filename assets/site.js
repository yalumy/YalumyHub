// Shared Yalumy navigation and visual theme. Existing lesson/game scripts remain untouched.
(() => {
  const path = location.pathname;
  const marker = "/YalumyHub/";
  const idx = path.indexOf(marker);
  const root = idx >= 0 ? path.slice(0, idx + marker.length) : "/";
  const css = document.createElement("link");
  css.rel = "stylesheet"; css.href = root + "assets/svt-floral.css";
  document.head.appendChild(css);
  if (document.querySelector(".yalumy-bottom-nav")) return;
  const nav = document.createElement("nav");
  nav.className = "yalumy-bottom-nav";
  nav.setAttribute("aria-label", "Yalumy navigation");
  const items = [
    ["Home", root + "index.html", path === root || path.endsWith("/index.html") && !/\/(courses|lessons|focus|relax)\//.test(path)],
    ["SVT Lessons", root + "courses/index.html", /\/(courses|lessons|flashcards|games)\//.test(path)],
    ["Focus", root + "focus/index.html", /\/focus\//.test(path)],
    ["Breathe", root + "relax/index.html", /\/relax\//.test(path)]
  ];
  items.forEach(([label, href, active]) => {
    const a = document.createElement("a"); a.href = href; a.textContent = label;
    if (active) a.setAttribute("aria-current", "page");
    nav.appendChild(a);
  });
  document.body.appendChild(nav);
})();