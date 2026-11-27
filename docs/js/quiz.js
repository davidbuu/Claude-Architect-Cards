// Quiz screen: setup → questions (practice or exam) → results.
window.Quiz = (() => {
  const LETTERS = ["A", "B", "C", "D"];
  const ALL_MODULES = Object.keys(U.MODULES);
  const LEVELS = ["easy", "medium", "hard"];
  const byId = Object.fromEntries(window.QUESTIONS.map(q => [q.id, q]));

  let root = null;
  let session = null; // active quiz, survives tab switches
  let results = null; // last finished session

  const defaults = { mode: "practice", modules: ALL_MODULES, levels: LEVELS, count: "20", onlyWrong: false };
  let settings = Object.assign({}, defaults, Store.getSettings());

  // ---------- filtering ----------
  function pool(s) {
    const wrong = new Set(Store.wrongIds());
    return window.QUESTIONS.filter(q =>
      s.modules.includes(q.module) && s.levels.includes(q.difficulty) && (!s.onlyWrong || wrong.has(q.id)));
  }

  // ---------- setup ----------
  function renderSetup() {
    const matching = pool(settings).length;
    const wrongCount = Store.wrongIds().length;
    const chip = (group, value, label, on) =>
      `<button type="button" class="chip" data-group="${group}" data-value="${value}" aria-pressed="${on}">${label}</button>`;

    root.innerHTML = `
      <div class="course-banner">
        <div class="course-eyebrow">Study companion</div>
        <div class="course-name">Claude Certified Architect – Professional</div>
        <p>Everything here – questions, concepts and terms – covers the five modules of Anthropic's
          <em>Claude Certified Architect – Professional</em> prep course.</p>
        <p class="disclaimer"><strong>Not an official Anthropic app.</strong> This is an independent study aid. It isn't made, endorsed or reviewed by Anthropic, and the questions aren't real exam questions.</p>
        <a class="btn" href="${CONFIG.courseUrl}" target="_blank" rel="noopener">Open the course on Skilljar ↗</a>
      </div>
      <h1>Practice questions</h1>
      <p class="muted">${window.QUESTIONS.length} questions across five modules, rated easy, medium and hard.</p>
      <div class="card">
        <div class="field"><span class="label">Mode</span><div class="chips">
          ${chip("mode", "practice", "Practice – feedback after each answer", settings.mode === "practice")}
          ${chip("mode", "exam", "Exam – timed, results at the end", settings.mode === "exam")}
        </div></div>
        <div class="field"><span class="label">Modules</span><div class="chips">
          ${ALL_MODULES.map(m => chip("modules", m, `${m} · ${U.MODULES[m]}`, settings.modules.includes(m))).join("")}
        </div></div>
        <div class="field"><span class="label">Difficulty</span><div class="chips">
          ${LEVELS.map(l => chip("levels", l, l[0].toUpperCase() + l.slice(1), settings.levels.includes(l))).join("")}
        </div></div>
        <div class="field"><span class="label">Number of questions</span><div class="chips">
          ${["10", "20", "50", "all"].map(c => chip("count", c, c === "all" ? "All" : c, settings.count === c)).join("")}
        </div></div>
        <div class="field"><div class="chips">
          ${chip("onlyWrong", "1", `Only questions I last got wrong (${wrongCount})`, settings.onlyWrong)}
        </div></div>
        <div class="btn-row">
          <button class="btn primary" id="start" ${matching ? "" : "disabled"}>Start · ${Math.min(matching, settings.count === "all" ? matching : +settings.count)} questions</button>
        </div>
        <p class="muted small" style="margin:10px 0 0">${matching} questions match your filters.</p>
      </div>
      ${renderStats()}`;

    root.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => toggle(b.dataset.group, b.dataset.value)));
    root.querySelector("#start").addEventListener("click", () => start(null));
    const reset = root.querySelector("#reset-progress");
    if (reset) reset.addEventListener("click", () => {
      if (confirm("Reset all saved progress on this device?")) { Store.reset(); renderSetup(); }
    });
  }

  function toggle(group, value) {
    if (group === "mode" || group === "count") settings[group] = value;
    else if (group === "onlyWrong") settings.onlyWrong = !settings.onlyWrong;
    else {
      const list = settings[group];
      const next = list.includes(value) ? list.filter(v => v !== value) : list.concat(value);
      if (next.length) settings[group] = next; // keep at least one selected
    }
    Store.setSettings(settings);
    renderSetup();
  }

  function renderStats() {
    let seen = 0, correct = 0;
    const rows = ALL_MODULES.map(m => {
      const qs = window.QUESTIONS.filter(q => q.module === m);
      let s = 0, c = 0;
      qs.forEach(q => { const a = Store.answer(q.id); if (a) { s++; if (a.last) c++; } });
      seen += s; correct += c;
      return `<tr><td>${m}</td><td class="num">${s}/${qs.length}</td>
        <td style="width:40%"><div class="bar"><span style="width:${U.pct(c, qs.length)}%"></span></div></td>
        <td class="num">${s ? U.pct(c, s) + "%" : "–"}</td></tr>`;
    }).join("");
    if (!seen) return `<div class="card"><h2>Your progress</h2><p class="muted" style="margin:0">No answers yet. Progress is saved in this browser only.</p></div>`;
    return `<div class="card"><h2>Your progress</h2>
      <p class="muted small">Answered ${seen} of ${window.QUESTIONS.length} · ${U.pct(correct, seen)}% right on the latest attempt. Saved in this browser only.</p>
      <table class="stat-table"><thead><tr><th>Module</th><th class="num">Answered</th><th>Correct (of all)</th><th class="num">Accuracy</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="btn-row"><button class="btn" id="reset-progress">Reset progress</button></div></div>`;
  }

  // ---------- session ----------
  function start(ids) {
    let qs = ids ? ids.map(id => byId[id]) : U.shuffle(pool(settings));
    if (!ids && settings.count !== "all") qs = qs.slice(0, +settings.count);
    session = {
      mode: settings.mode,
      items: qs.map(q => ({ q, order: U.shuffle([0, 1, 2, 3]), pick: null })),
      idx: 0,
      revealed: false,
      deadline: settings.mode === "exam" ? Date.now() + qs.length * CONFIG.examSecondsPerQuestion * 1000 : null
    };
    results = null;
    renderQuestion();
  }

  function current() { return session.items[session.idx]; }

  function renderQuestion() {
    const it = current(), q = it.q, n = session.items.length, exam = session.mode === "exam";
    const reveal = !exam && session.revealed;
    const last = session.idx === n - 1;

    const opts = it.order.map((oi, pos) => {
      let cls = "option";
      if (reveal) { if (oi === q.answer) cls += " correct"; else if (oi === it.pick) cls += " wrong"; }
      else if (oi === it.pick) cls += " selected";
      return `<button type="button" class="${cls}" data-oi="${oi}" ${reveal ? "disabled" : ""}>
        <span class="key">${LETTERS[pos]}</span><span>${U.inline(q.options[oi])}</span></button>`;
    }).join("");

    let feedback = "";
    if (reveal) {
      const ok = it.pick === q.answer;
      feedback = `<div class="feedback" role="status">
        <strong class="${ok ? "ok" : "bad"}">${ok ? "Correct." : "Not quite."}</strong> ${U.inline(q.explanation)}
        <div class="source muted small">Source: ${U.esc(q.source)}${reportLink(q)}</div></div>`;
    }

    let buttons;
    if (exam) {
      buttons = `<button class="btn" id="prev" ${session.idx ? "" : "disabled"}>Back</button>
        <button class="btn primary" id="next">${last ? "Finish exam" : "Next"}</button>`;
    } else {
      buttons = reveal ? `<button class="btn primary" id="next">${last ? "See results" : "Next question"}</button>` : "";
    }

    root.innerHTML = `
      <div class="q-head">
        <span>Question ${session.idx + 1} of ${n}${exam ? " · Exam" : ""}</span>
        <span>${exam ? `<span class="timer" id="timer"></span>` : ""}
          <button class="btn" id="quit" style="padding:4px 10px;margin-left:8px">Quit</button></span>
      </div>
      <div class="progress"><span style="width:${U.pct(session.idx + (reveal ? 1 : 0), n)}%"></span></div>
      <div class="card">
        <div class="meta"><span class="badge">${q.module}</span><span class="badge">${U.esc(q.topic)}</span>
          <span class="badge ${q.difficulty}">${q.difficulty}</span></div>
        <p class="question">${U.inline(q.question)}</p>
        <div class="options">${opts}</div>
        ${feedback}
        <div class="btn-row">${buttons}</div>
        <p class="muted small" style="margin:10px 0 0">Keys: 1–4 or A–D to answer${exam ? ", Enter for next" : ", Enter to continue"}.</p>
      </div>`;

    root.querySelectorAll(".option").forEach(b => b.addEventListener("click", () => choose(+b.dataset.oi)));
    const next = root.querySelector("#next"); if (next) next.addEventListener("click", advance);
    const prev = root.querySelector("#prev"); if (prev) prev.addEventListener("click", () => { session.idx--; renderQuestion(); });
    root.querySelector("#quit").addEventListener("click", quit);
    if (exam) tick();
    if (reveal && next) next.focus();
  }

  function reportLink(q) {
    if (!CONFIG.repoUrl) return "";
    const url = `${CONFIG.repoUrl.replace(/\/$/, "")}/issues/new?title=${encodeURIComponent("Question " + q.id + ": ")}&body=${encodeURIComponent("Question: " + q.question + "\n\nWhat's wrong:\n")}`;
    return ` · <a href="${U.esc(url)}" target="_blank" rel="noopener">Report a problem</a>`;
  }

  function choose(oi) {
    const it = current();
    if (session.mode === "exam") { it.pick = oi; renderQuestion(); return; }
    if (session.revealed) return;
    it.pick = oi;
    session.revealed = true;
    Store.record(it.q.id, oi === it.q.answer);
    renderQuestion();
  }

  function advance() {
    if (session.mode === "practice" && !session.revealed) return;
    if (session.idx === session.items.length - 1) return finish();
    session.idx++;
    session.revealed = false;
    renderQuestion();
    window.scrollTo(0, 0);
  }

  function quit() {
    const answered = session.items.filter(i => i.pick !== null).length;
    if (answered && !confirm("Quit this quiz? Answers so far " + (session.mode === "exam" ? "will not be saved." : "are already saved."))) return;
    session = null;
    renderSetup();
  }

  // ---------- exam timer ----------
  let timerId = null;
  function tick() {
    clearInterval(timerId);
    const update = () => {
      if (!session || session.mode !== "exam") return clearInterval(timerId);
      const left = Math.max(0, Math.round((session.deadline - Date.now()) / 1000));
      const el = document.getElementById("timer");
      if (el) {
        el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
        el.classList.toggle("low", left < 60);
      }
      if (left === 0) { clearInterval(timerId); finish(true); }
    };
    update();
    timerId = setInterval(update, 1000);
  }

  // ---------- results ----------
  function finish(timedOut) {
    clearInterval(timerId);
    if (session.mode === "exam") session.items.forEach(i => { if (i.pick !== null) Store.record(i.q.id, i.pick === i.q.answer); });
    results = { mode: session.mode, items: session.items, timedOut: !!timedOut };
    session = null;
    renderResults();
    window.scrollTo(0, 0);
  }

  function breakdown(items, key, keys) {
    return keys.map(k => {
      const sub = items.filter(i => i.q[key] === k);
      if (!sub.length) return "";
      const c = sub.filter(i => i.pick === i.q.answer).length;
      return `<tr><td>${key === "module" ? k + " · " + U.MODULES[k] : k[0].toUpperCase() + k.slice(1)}</td>
        <td class="num">${c}/${sub.length}</td><td style="width:35%"><div class="bar"><span style="width:${U.pct(c, sub.length)}%"></span></div></td></tr>`;
    }).join("");
  }

  function renderResults() {
    const items = results.items, n = items.length;
    const correct = items.filter(i => i.pick === i.q.answer).length;
    const missed = items.filter(i => i.pick !== i.q.answer);
    const review = missed.map(i => `
      <div class="review-item">
        <div class="meta"><span class="badge">${i.q.module}</span><span class="badge ${i.q.difficulty}">${i.q.difficulty}</span></div>
        <strong>${U.inline(i.q.question)}</strong>
        <p class="ans small">Your answer: ${i.pick === null ? "<em>not answered</em>" : U.inline(i.q.options[i.pick])}</p>
        <p class="ans small"><strong>Correct:</strong> ${U.inline(i.q.options[i.q.answer])}</p>
        <p class="muted small" style="margin:4px 0 0">${U.inline(i.q.explanation)}</p>
      </div>`).join("");

    root.innerHTML = `
      <h1>Results</h1>
      ${results.timedOut ? `<p class="muted">Time ran out – unanswered questions count as wrong.</p>` : ""}
      <div class="card">
        <div class="score">${U.pct(correct, n)}%</div>
        <p class="muted" style="margin:6px 0 0">${correct} of ${n} correct · ${results.mode === "exam" ? "Exam" : "Practice"} mode</p>
        <div class="btn-row">
          ${missed.length ? `<button class="btn primary" id="retry">Retry the ${missed.length} missed</button>` : ""}
          <button class="btn" id="again">New quiz</button>
        </div>
      </div>
      <div class="card"><h2>Breakdown</h2>
        <table class="stat-table"><tbody>${breakdown(items, "module", ALL_MODULES)}</tbody></table>
        <table class="stat-table" style="margin-top:12px"><tbody>${breakdown(items, "difficulty", LEVELS)}</tbody></table>
      </div>
      ${missed.length ? `<div class="card"><h2>Review missed questions</h2>${review}</div>` : `<div class="card"><p style="margin:0">Perfect score – nothing to review.</p></div>`}`;

    const retry = root.querySelector("#retry");
    if (retry) retry.addEventListener("click", () => { settings.mode = results.mode; start(U.shuffle(missed.map(i => i.q.id))); });
    root.querySelector("#again").addEventListener("click", () => { results = null; renderSetup(); });
  }

  // ---------- public ----------
  return {
    render(el) {
      root = el;
      if (session) renderQuestion();
      else if (results) renderResults();
      else renderSetup();
    },
    onKey(e) {
      if (!session || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const pos = "1234".indexOf(k) >= 0 ? "1234".indexOf(k) : "abcd".indexOf(k);
      if (pos >= 0 && k.length === 1) {
        const oi = current().order[pos];
        if (oi !== undefined) { e.preventDefault(); choose(oi); }
      } else if (k === "enter" && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault(); advance();
      }
    }
  };
})();
