// Hash router, tab state and theme toggle.
(() => {
  const app = document.getElementById("app");
  const screens = { practice: Practice, concepts: Concepts, terms: Terms };
  const aliases = { quiz: "practice", exams: "practice" }; // old links

  function route() {
    const name = (location.hash.match(/^#\/(\w+)/) || [])[1];
    if (aliases[name]) { location.replace("#/" + aliases[name]); return; }
    const key = screens[name] ? name : "practice";
    document.querySelectorAll(".tabs a").forEach(a => {
      if (a.dataset.tab === key) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    screens[key].render(app);
    window.scrollTo(0, 0);
  }

  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea")) return;
    if ((location.hash || "#/practice").startsWith("#/practice")) Practice.onKey(e);
  });

  // Theme: saved choice wins, otherwise follow the system.
  const root = document.documentElement;
  const saved = Store.getTheme();
  if (saved) root.dataset.theme = saved;
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    Store.setTheme(root.dataset.theme);
  });

  window.addEventListener("hashchange", route);
  route();
})();
