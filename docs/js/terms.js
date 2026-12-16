// Terms screen: merged glossary from all modules, A–Z, with search and module filter.
window.Terms = (() => {
  let filter = { module: "all", q: "" };

  const sortKey = t => t.term.replace(/[^a-z0-9]/gi, "").toLowerCase();
  const terms = window.TERMS.slice().sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
  const strip = html => html.replace(/<[^>]+>/g, "");
  const index = terms.map(t => ({ t, hay: (t.term + " " + t.defs.map(d => strip(d.text)).join(" ")).toLowerCase() }));

  function render(root) {
    const mods = Object.keys(U.MODULES);
    root.innerHTML = `
      <h1>Terms</h1>
      <p class="muted">${terms.length} terms from the five module glossaries of the Architect – Professional course. Terms defined in more than one module show each definition.</p>
      <div class="sticky-filters">
        <input class="input" id="t-search" type="search" placeholder="Search terms and definitions…" value="${U.esc(filter.q)}" aria-label="Search terms">
        <div class="chips" style="margin-top:8px">
          <button type="button" class="chip" data-m="all" aria-pressed="${filter.module === "all"}">All</button>
          ${mods.map(m => `<button type="button" class="chip" data-m="${m}" aria-pressed="${filter.module === m}" title="${U.MODULES[m]}">${m}</button>`).join("")}
        </div>
      </div>
      <p class="muted small" id="t-count"></p>
      <div class="card" id="t-list"></div>`;

    const list = root.querySelector("#t-list");
    const count = root.querySelector("#t-count");
    const draw = () => {
      const q = filter.q.trim().toLowerCase();
      const hits = index.filter(x => (filter.module === "all" || x.t.modules.includes(filter.module)) && (!q || x.hay.includes(q)));
      count.textContent = `${hits.length} of ${terms.length} terms`;
      if (!hits.length) { list.innerHTML = `<p class="muted empty">No terms match.</p>`; return; }
      let html = "", lastLetter = null;
      hits.forEach(({ t }) => {
        const letter = /[a-z]/i.test(sortKey(t)[0]) ? sortKey(t)[0].toUpperCase() : "#";
        if (letter !== lastLetter && !q) { html += `<div class="letter">${letter}</div>`; lastLetter = letter; }
        const defs = t.defs
          .filter(d => filter.module === "all" || d.module === filter.module)
          .map(d => `<p class="term-def"><span class="badge">${d.module}</span>${d.text}</p>`).join("");
        html += `<div class="term" id="term-${t.id}"><div class="term-name">${U.inline(t.term)}</div>${defs}</div>`;
      });
      list.innerHTML = html;
    };

    root.querySelector("#t-search").addEventListener("input", e => { filter.q = e.target.value; draw(); });
    root.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
      filter.module = b.dataset.m;
      root.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
      draw();
    }));
    draw();
  }

  return { render };
})();
