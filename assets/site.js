// Yalumy shared layer: keep navigation simple and preserve existing lesson scripts.
(() => {
  const path = location.pathname;
  const marker = "/YalumyHub/";
  const markerIndex = path.indexOf(marker);
  let root = markerIndex >= 0 ? path.slice(0, markerIndex + marker.length) : "/";
  if (markerIndex < 0 && path.startsWith("/YalumyHub/")) root = "/YalumyHub/";
  const style = document.createElement("link");
  style.rel = "stylesheet"; style.href = root + "assets/svt-floral.css";
  document.head.appendChild(style);

  const key = "yalumy-language";
  let language = localStorage.getItem(key) || document.documentElement.lang || "en";
  const button = document.getElementById("langToggle") || document.getElementById("yalumyLanguageToggle") || (() => {
    const b = document.createElement("button"); b.type = "button"; b.id = "yalumyLanguageToggle"; b.className = "yalumy-language-toggle"; document.body.appendChild(b); return b;
  })();
  const apply = () => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.body.classList.toggle("arabic-interface", language === "ar");
    document.querySelectorAll("[data-en][data-ar]").forEach(el => { el.innerHTML = el.dataset[language]; });
    button.textContent = language === "ar" ? "English" : "العربية";
  };
  button.addEventListener("click", () => { language = language === "ar" ? "en" : "ar"; localStorage.setItem(key, language); apply(); });
  apply();
})();