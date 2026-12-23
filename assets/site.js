// One shared header and one shared navigation across the entire Yalumy learning site.
(() => {
  const path = location.pathname, marker = "/YalumyHub/", idx = path.indexOf(marker);
  const root = idx >= 0 ? path.slice(0, idx + marker.length) : "/";
  const css = document.createElement("link"); css.rel = "stylesheet"; css.href = root + "assets/svt-floral.css"; document.head.appendChild(css);
  if (document.querySelector(".yalumy-shared-header")) return;
  const oldActions = document.querySelector(".focus-header .header-actions");
  const languageButton = document.getElementById("langToggle") || document.getElementById("yalumyLanguageToggle");
  document.querySelectorAll(".navbar,.site-header,.topbar,.focus-header,.relax-header").forEach(el => { el.hidden = true; });
  const header = document.createElement("header"); header.className = "yalumy-shared-header";
  const brand = document.createElement("a"); brand.className = "yalumy-shared-brand"; brand.href = root + "index.html";
  const logo = document.createElement("img"); logo.src = root + "assets/images/favicon.png"; logo.alt = "";
  const name = document.createElement("span"); name.textContent = "Yalumy";
  brand.append(logo,name);
  const nav = document.createElement("nav"); nav.className = "yalumy-shared-nav"; nav.setAttribute("aria-label","Main navigation");
  [["Home","index.html"],["SVT Lessons","courses/index.html"],["Focus","focus/index.html"],["Breathe","relax/index.html"]].forEach(([label,url])=>{
    const a=document.createElement("a");a.href=root+url;a.textContent=label;
    if((label==="Home"&&(path===root||path===root+"index.html"))||(label==="SVT Lessons"&&/\/(courses|lessons|flashcards|games)\//.test(path))||(label==="Focus"&&/\/focus\//.test(path))||(label==="Breathe"&&/\/relax\//.test(path)))a.setAttribute("aria-current","page");
    nav.appendChild(a);
  });
  header.append(brand,nav);
  if(languageButton){languageButton.classList.add("yalumy-header-language");header.appendChild(languageButton);}
  if(oldActions)header.appendChild(oldActions);
  document.body.insertBefore(header,document.body.firstChild);
  const oldBottom=document.querySelector(".yalumy-bottom-nav");if(oldBottom)oldBottom.remove();
})();