// Concepts screen: expandable cards grouped by module, with module filter and search.
window.Concepts = (() => {
  let filter = { module: "all", q: "" };

  function text(html) { const d = document.createElement("div"); d.innerHTML = html; return d.textContent.toLowerCase(); }
  const index = window.CONCEPTS.map(c => ({ c, hay: (c.title + " " + c.summary + " " + text(c.body)).toLowerCase() }));

  function render(root) {
    const mods = Object.keys(U.MODULES);
    root.innerHTML = `
      <h1>Concepts</h1>
      <p class="muted">${window.CONCEPTS.length} cards with the frameworks, tables and decision rules from each module of the Architect – Professional course. Tap a card to open it.</p>
      <div class="sticky-filters">
        <input class="input" id="c-search" type="search" placeholder="Search concepts…" value="${U.esc(filter.q)}" aria-label="Search concepts">
        <div class="chips" style="margin-top:8px">
          <button type="button" class="chip" data-m="all" aria-pressed="${filter.module === "all"}">All</button>
          ${mods.map(m => `<button type="button" class="chip" data-m="${m}" aria-pressed="${filter.module === m}" title="${U.MODULES[m]}">${m}</button>`).join("")}
        </div>
        <div class="btn-row" style="margin-top:8px">
          <button class="btn" id="c-expand" style="padding:6px 12px">Open all</button>
          <button class="btn" id="c-collapse" style="padding:6px 12px">Close all</button>
        </div>
      </div>
      <div id="c-list"></div>`;

    const list = root.querySelector("#c-list");
    const draw = () => {
      const q = filter.q.trim().toLowerCase();
      const hits = index.filter(x => (filter.module === "all" || x.c.module === filter.module) && (!q || x.hay.includes(q)));
      if (!hits.length) { list.innerHTML = `<p class="muted empty">No concepts match.</p>`; return; }
      let html = "", lastMod = null;
      hits.forEach(({ c }) => {
        if (c.module !== lastMod) { html += `<h2 class="module-heading">${c.module} · ${U.MODULES[c.module]}</h2>`; lastMod = c.module; }
        html += `<details class="concept" id="${c.id}" ${q ? "open" : ""}>
          <summary><div><div class="concept-title">${U.esc(c.title)}</div><div class="muted small">${U.esc(c.summary)}</div></div></summary>
          <div class="concept-body">${c.body}</div></details>`;
      });
      list.innerHTML = html;
    };

    root.querySelector("#c-search").addEventListener("input", e => { filter.q = e.target.value; draw(); });
    root.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
      filter.module = b.dataset.m;
      root.querySelectorAll(".chip").forEach(x => x.setAttribute("aria-pressed", x === b));
      draw();
    }));
    root.querySelector("#c-expand").addEventListener("click", () => list.querySelectorAll("details").forEach(d => d.open = true));
    root.querySelector("#c-collapse").addEventListener("click", () => list.querySelectorAll("details").forEach(d => d.open = false));
    draw();
  }

  return { render };
})();
