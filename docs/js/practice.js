// Practice screen for both certifications: setup (mock exams + custom quiz) → run (timed exam or practice) → results.
// Both question banks are converted on load into one shape:
//   { uid, id, cert, group, topic?, difficulty?, n, q, o, why, ref }  — the first n options in o are correct.
// One attempt at a time is saved in the browser, so a reload or tab switch can resume it.
window.Practice = (() => {
  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const LEVELS = ["easy", "medium", "hard"];
  const MOCK_SIZE = 70;

  // ---------- question banks ----------
  const archQs = window.QUESTIONS.map(q => ({
    uid: q.id, id: q.id, cert: "architect", group: q.module, topic: q.topic, difficulty: q.difficulty, n: 1,
    q: q.question, o: [q.options[q.answer]].concat(q.options.filter((_, i) => i !== q.answer)),
    why: q.explanation, ref: q.source
  }));

  const devExams = window.EXAMS || [];
  const devQs = [];
  const devMocks = devExams.map(e => {
    const uids = e.questions.map(q => {
      const uid = e.id + ":" + q.id;
      devQs.push({ uid, id: q.id, cert: "developer", group: String(q.d), set: e.sub, n: q.n, q: q.q, o: q.o, why: q.why, ref: q.ref });
      return uid;
    });
    return { id: e.id, title: e.sub, minutes: e.minutes, size: uids.length, multi: e.questions.filter(q => q.n > 1).length,
      desc: "Full length, fixed set. Shares no questions with the other mock exam.", draw: () => uids };
  });
  const devDomains = devExams[0] ? devExams[0].domains : {};

  // A fresh 70-question draw, weighted by each module's share of the bank (largest-remainder rounding).
  function weightedDraw(qs, size, groups) {
    const parts = groups.map(g => {
      const pool = qs.filter(q => q.group === g.k), exact = size * pool.length / qs.length;
      return { pool, take: Math.floor(exact), rest: exact % 1 };
    });
    let left = size - parts.reduce((s, p) => s + p.take, 0);
    parts.slice().sort((a, b) => b.rest - a.rest).forEach(p => { if (left > 0) { p.take++; left--; } });
    return parts.flatMap(p => U.shuffle(p.pool).slice(0, p.take).map(q => q.uid));
  }

  const archGroups = Object.keys(U.MODULES).map(k => ({ k, name: U.MODULES[k], label: `${k} · ${U.MODULES[k]}` }));
  const devGroups = Object.keys(devDomains).map(k => ({ k, name: devDomains[k].name, weight: devDomains[k].weight, label: `${k}. ${devDomains[k].name}` }));

  const CERTS = {
    architect: {
      key: "architect", short: "Architect – Professional", full: "Claude Certified Architect – Professional",
      blurb: "These questions, and the Concepts and Terms tabs, cover the five modules of Anthropic's <em>Claude Certified Architect – Professional</em> prep course.",
      courseUrl: CONFIG.courseUrl, groupWord: "Module", groupsWord: "Modules", groups: archGroups, levels: true, metaUpfront: true,
      questions: archQs,
      mocks: [{ id: "arch-generated", title: "Mock exam", size: MOCK_SIZE, multi: 0,
        minutes: Math.round(MOCK_SIZE * CONFIG.examSecondsPerQuestion / 60),
        desc: `A new draw of ${MOCK_SIZE} questions on every attempt, weighted by module. It is not based on a published exam format.`,
        draw: () => weightedDraw(archQs, MOCK_SIZE, archGroups) }]
    },
    developer: {
      key: "developer", short: "Developer – Foundations", full: "Claude Certified Developer – Foundations",
      blurb: `Full-length mock exams weighted to the exam guide that took effect on December 7, 2026.
        The Concepts and Terms tabs don't cover this certification yet.`,
      courseUrl: null, groupWord: "Domain", groupsWord: "Domains", groups: devGroups, levels: false, metaUpfront: false,
      questions: devQs, mocks: devMocks,
      scoreNote: "The real exam reports a scaled score from 100 to 1,000 with a pass mark of 720. Percent correct here can't be converted into a scaled score."
    }
  };
  const byUid = Object.fromEntries(archQs.concat(devQs).map(q => [q.uid, q]));

  // ---------- state ----------
  let root = null;
  let view = "setup";               // setup | run | results
  let reviewAll = false;
  let timerId = null;

  let S = Store.getAttempt();       // current attempt (see begin() for its shape)
  if (S && (!CERTS[S.cert] || !S.order || !S.order.every(u => byUid[u]))) { S = null; Store.setAttempt(null); }

  // Settings: { cert, architect: {...}, developer: {...} }. Older saves had the Architect quiz settings at the top level.
  const defaults = c => ({ mode: "practice", groups: CERTS[c].groups.map(g => g.k), levels: LEVELS.slice(), count: "20", onlyWrong: false });
  let settings = (() => {
    const s = Store.getSettings() || {};
    const out = { cert: CERTS[s.cert] ? s.cert : "architect", architect: defaults("architect"), developer: defaults("developer") };
    if (s.modules) Object.assign(out.architect, { mode: s.mode, groups: s.modules, levels: s.levels, count: s.count, onlyWrong: s.onlyWrong });
    ["architect", "developer"].forEach(c => { if (s[c]) Object.assign(out[c], s[c]); });
    return out;
  })();
  const C = () => CERTS[settings.cert];
  const cs = () => settings[settings.cert];
  const saveSettings = () => Store.setSettings(settings);

  const save = () => Store.setAttempt(S);
  const onScreen = () => (location.hash || "#/practice").startsWith("#/practice");
  const Q = uid => byUid[uid];
  const isRight = uid => { const a = S.ans[uid] || [], q = Q(uid); return a.length === q.n && a.every(oi => oi < q.n); };
  const answered = uid => (S.ans[uid] || []).length > 0;
  const groupOf = q => CERTS[q.cert].groups.find(g => g.k === q.group);
  const selectLabel = n => n === 1 ? "Select one" : "Select " + (["", "", "two", "three"][n] || n);
  function clock(sec) {
    sec = Math.max(0, Math.floor(sec));
    const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0");
  }
  const chip = (group, value, label, on, extra = "") =>
    `<button type="button" class="chip" data-group="${group}" data-value="${value}" aria-pressed="${on}" ${extra}>${label}</button>`;

  // ---------- setup ----------
  function pool() {
    const s = cs(), wrong = new Set(Store.wrongIds());
    return C().questions.filter(q => s.groups.includes(q.group) && (!C().levels || s.levels.includes(q.difficulty)) && (!s.onlyWrong || wrong.has(q.uid)));
  }

  function renderSetup() {
    view = "setup";
    const c = C(), s = cs(), matching = pool().length;
    const wrongCount = Store.wrongIds().filter(u => byUid[u] && byUid[u].cert === c.key).length;
    const startCount = Math.min(matching, s.count === "all" ? matching : +s.count);

    const resume = S ? (() => {
      const done = S.order.filter(answered).length;
      const text = S.done ? "A finished attempt is saved in this browser."
        : `${done} of ${S.order.length} answered${S.mode === "exam" ? `, ${clock(S.left)} left on the clock` : " in practice mode"}.`;
      return `<div class="card resume"><h2>${S.done ? "Last attempt" : "Attempt in progress"} · ${U.esc(S.title)}</h2>
        <p class="muted" style="margin:0">${U.esc(CERTS[S.cert].short)} · ${text}</p>
        <div class="btn-row"><button class="btn primary" id="x-resume">${S.done ? "Open results" : "Continue"}</button>
          <button class="btn" id="x-discard">Discard</button></div></div>`;
    })() : "";

    const mocks = c.mocks.map(m => `
      <div class="card">
        <h3>${U.esc(m.title)}</h3>
        <p class="muted small" style="margin:0">${U.esc(m.desc)}</p>
        <div class="facts">
          <div><span class="muted small">Questions</span><strong>${m.size}</strong></div>
          <div><span class="muted small">Time limit</span><strong>${m.minutes} min</strong></div>
          ${m.multi ? `<div><span class="muted small">Select-two items</span><strong>${m.multi}</strong></div>` : ""}
        </div>
        <div class="btn-row">
          <button class="btn primary" data-mock="${m.id}" data-mode="exam">Start timed exam</button>
          <button class="btn" data-mock="${m.id}" data-mode="practice">Practice mode</button>
        </div></div>`).join("");

    root.innerHTML = `
      <div class="chips cert-switch" role="group" aria-label="Certification">
        ${Object.values(CERTS).map(x => chip("cert", x.key, x.short, x.key === c.key)).join("")}
      </div>
      <div class="course-banner">
        <div class="course-eyebrow">Study companion</div>
        <div class="course-name">${U.esc(c.full)}</div>
        <p>${c.blurb}</p>
        ${c.courseUrl ? `<a class="btn" href="${U.esc(c.courseUrl)}" target="_blank" rel="noopener">Open the course on Skilljar ↗</a>` : ""}
      </div>
      ${resume}
      <h1>Mock exams</h1>
      <p class="muted">Timed exams show answers at the end. Practice mode has no clock and explains each question when you check it.
        Question and option order change on every attempt.${c.scoreNote ? " " + c.scoreNote : ""}</p>
      <div class="mock-grid">${mocks}</div>

      <h1 style="margin-top:22px">Custom quiz</h1>
      <p class="muted">Pick ${c.groupsWord.toLowerCase()}${c.levels ? ", difficulty" : ""} and length from all ${c.questions.length} ${c.short} questions.</p>
      <div class="card">
        <div class="field"><span class="label">Mode</span><div class="chips">
          ${chip("mode", "practice", "Practice – feedback after each answer", s.mode === "practice")}
          ${chip("mode", "exam", "Exam – timed, results at the end", s.mode === "exam")}
        </div></div>
        <div class="field"><span class="label">${c.groupsWord}</span><div class="chips">
          ${c.groups.map(g => chip("groups", g.k, U.esc(g.label), s.groups.includes(g.k))).join("")}
        </div></div>
        ${c.levels ? `<div class="field"><span class="label">Difficulty</span><div class="chips">
          ${LEVELS.map(l => chip("levels", l, l[0].toUpperCase() + l.slice(1), s.levels.includes(l))).join("")}
        </div></div>` : ""}
        <div class="field"><span class="label">Number of questions</span><div class="chips">
          ${["10", "20", "50", "all"].map(n => chip("count", n, n === "all" ? "All" : n, s.count === n)).join("")}
        </div></div>
        <div class="field"><div class="chips">
          ${chip("onlyWrong", "1", `Only questions I last got wrong (${wrongCount})`, s.onlyWrong)}
        </div></div>
        <div class="btn-row">
          <button class="btn primary" id="x-custom" ${matching ? "" : "disabled"}>Start · ${startCount} questions</button>
        </div>
        <p class="muted small" style="margin:10px 0 0">${matching} questions match your filters.</p>
      </div>
      ${renderStats()}`;

    root.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => toggle(b.dataset.group, b.dataset.value)));
    root.querySelectorAll("[data-mock]").forEach(b => b.addEventListener("click", () => {
      const m = c.mocks.find(x => x.id === b.dataset.mock);
      begin({ cert: c.key, title: m.title, mode: b.dataset.mode, uids: m.draw(), minutes: m.minutes });
    }));
    root.querySelector("#x-custom").addEventListener("click", () => {
      let uids = U.shuffle(pool()).map(q => q.uid);
      if (s.count !== "all") uids = uids.slice(0, +s.count);
      begin({ cert: c.key, title: "Custom quiz", mode: s.mode, uids,
        minutes: Math.ceil(uids.length * CONFIG.examSecondsPerQuestion / 60) });
    });
    const r = root.querySelector("#x-resume");
    if (r) r.addEventListener("click", () => S.done ? renderResults() : openRun());
    const d = root.querySelector("#x-discard");
    if (d) d.addEventListener("click", () => {
      if (!S.done && !confirm("Discard this attempt?")) return;
      stopTimer(); S = null; save(); renderSetup();
    });
    const reset = root.querySelector("#reset-progress");
    if (reset) reset.addEventListener("click", () => {
      if (confirm(`Reset your saved ${c.short} progress on this device?`)) { Store.forget(c.questions.map(q => q.uid)); renderSetup(); }
    });
  }

  function toggle(group, value) {
    const s = cs();
    if (group === "cert") settings.cert = value;
    else if (group === "mode" || group === "count") s[group] = value;
    else if (group === "onlyWrong") s.onlyWrong = !s.onlyWrong;
    else {
      const list = s[group];
      const next = list.includes(value) ? list.filter(v => v !== value) : list.concat(value);
      if (next.length) s[group] = next; // keep at least one selected
    }
    saveSettings();
    renderSetup();
  }

  function renderStats() {
    const c = C();
    let seen = 0, correct = 0;
    const rows = c.groups.map(g => {
      const qs = c.questions.filter(q => q.group === g.k);
      let n = 0, k = 0;
      qs.forEach(q => { const a = Store.answer(q.uid); if (a) { n++; if (a.last) k++; } });
      seen += n; correct += k;
      return `<tr><td>${U.esc(g.label)}${g.weight ? ` <span class="muted small">· ${g.weight}%</span>` : ""}</td><td class="num">${n}/${qs.length}</td>
        <td style="width:30%"><div class="bar"><span style="width:${U.pct(k, qs.length)}%"></span></div></td>
        <td class="num">${n ? U.pct(k, n) + "%" : "–"}</td></tr>`;
    }).join("");
    const intro = seen
      ? `Answered ${seen} of ${c.questions.length} · ${U.pct(correct, seen)}% right on the latest attempt. Saved in this browser only.`
      : "No answers yet. Progress is saved in this browser only.";
    return `<div class="card"><h2>Your progress · ${U.esc(c.short)}</h2>
      <p class="muted small">${intro}</p>
      <table class="stat-table"><thead><tr><th>${c.groupWord}${c.groups[0] && c.groups[0].weight ? " · guide weight" : ""}</th><th class="num">Answered</th><th>Correct (of all)</th><th class="num">Accuracy</th></tr></thead><tbody>${rows}</tbody></table>
      ${seen ? `<div class="btn-row"><button class="btn" id="reset-progress">Reset progress</button></div>` : ""}</div>`;
  }

  // ---------- run ----------
  function begin({ cert, title, mode, uids, minutes, retry }) {
    if (S && !S.done && !confirm("Start a new attempt? The one in progress will be discarded.")) return;
    const opt = {};
    uids.forEach(u => { opt[u] = U.shuffle(Q(u).o.map((_, i) => i)); });
    S = { cert, title, mode, order: U.shuffle(uids), opt, ans: {}, flag: {}, checked: {}, i: 0,
          left: mode === "exam" ? minutes * 60 : null, used: 0, done: false, retry: !!retry };
    reviewAll = false;
    save();
    openRun();
  }

  function openRun() {
    view = "run";
    renderRun();
    startTimer();
    window.scrollTo(0, 0);
  }

  function startTimer() {
    stopTimer();
    timerId = setInterval(() => {
      if (!S || S.done) return stopTimer();
      S.used++;
      if (S.mode === "exam") {
        S.left--;
        if (S.left <= 0) { S.left = 0; finish(true); return; }
        const el = document.getElementById("x-clock");
        if (el && view === "run" && onScreen()) { el.textContent = clock(S.left); el.classList.toggle("low", S.left < Math.min(600, S.order.length * 15)); }
      }
      if (S.used % 10 === 0) save();
    }, 1000);
  }
  function stopTimer() { clearInterval(timerId); timerId = null; }

  function renderRun() {
    const uid = S.order[S.i], q = Q(uid), a = S.ans[uid] || [], c = CERTS[q.cert];
    const practice = S.mode === "practice", locked = practice && S.checked[uid];
    const n = S.order.length, last = S.i === n - 1, done = S.order.filter(answered).length;
    const showMeta = c.metaUpfront || locked;

    const opts = S.opt[uid].map((oi, pos) => {
      let cls = "option" + (q.n > 1 ? " multi" : "");
      const on = a.includes(oi);
      if (locked) { if (oi < q.n) cls += " correct"; else if (on) cls += " wrong"; }
      else if (on) cls += " selected";
      return `<button type="button" class="${cls}" data-oi="${oi}" aria-pressed="${on}" ${locked ? "disabled" : ""}>
        <span class="key">${LETTERS[pos]}</span><span>${U.inline(q.o[oi])}</span></button>`;
    }).join("");

    const feedback = locked ? `<div class="feedback" role="status">
        <strong class="${isRight(uid) ? "ok" : "bad"}">${isRight(uid) ? "Correct." : "Not quite."}</strong> ${U.inline(q.why)}
        <div class="source muted small">Source: ${U.esc(q.ref)}${reportLink(q)}</div></div>` : "";

    const nav = S.order.map((u, i) => {
      let k = "";
      if (answered(u)) k += " done";
      if (S.flag[u]) k += " flag";
      if (i === S.i) k += " cur";
      if (practice && S.checked[u]) k += isRight(u) ? " ok" : " no";
      return `<button type="button" class="${k.trim()}" data-i="${i}" aria-label="Question ${i + 1}${S.flag[u] ? ", flagged" : ""}">${i + 1}</button>`;
    }).join("");

    const g = groupOf(q);
    const meta = `<span class="badge">Question ${S.i + 1} of ${n}</span>
      ${q.n > 1 ? `<span class="badge multi-badge">${selectLabel(q.n)}</span>` : ""}
      ${showMeta ? `<span class="badge" title="${U.esc(g.name)}">${c.groupWord === "Domain" ? "Domain " + q.group : q.group}</span>` : ""}
      ${showMeta && q.topic ? `<span class="badge">${U.esc(q.topic)}</span>` : ""}
      ${showMeta && q.difficulty ? `<span class="badge ${q.difficulty}">${q.difficulty}</span>` : ""}`;

    root.innerHTML = `
      <div class="q-head">
        <span>${U.esc(c.short)} · ${U.esc(S.title)}${S.retry ? " (missed)" : ""} · ${practice ? "Practice" : "Exam"} · ${done}/${n} answered</span>
        <span>${practice ? "" : `<span class="timer" id="x-clock">${clock(S.left)}</span>`}
          <button class="btn" id="x-exit" style="padding:4px 10px;margin-left:8px" title="Keep this attempt and go back${practice ? "" : "; the clock pauses"}">Save and exit</button>
          <button class="btn" id="x-finish" style="padding:4px 10px;margin-left:4px">Finish</button></span>
      </div>
      <div class="progress"><span style="width:${U.pct(done, n)}%"></span></div>
      <div class="card">
        <div class="meta">${meta}</div>
        <p class="question">${U.inline(q.q)}</p>
        <div class="options">${opts}</div>
        ${feedback}
        <div class="btn-row" style="justify-content:space-between">
          <span class="btn-row" style="margin:0">
            <button class="btn" id="x-prev" ${S.i ? "" : "disabled"}>Back</button>
            <button class="btn" id="x-flag" aria-pressed="${!!S.flag[uid]}">${S.flag[uid] ? "Flagged" : "Flag for review"}</button>
          </span>
          <span class="btn-row" style="margin:0">
            ${practice && !locked && q.n > 1 ? `<button class="btn" id="x-check" ${a.length === q.n ? "" : "disabled"}>Check answer</button>` : ""}
            <button class="btn primary" id="x-next">${last ? "Finish" : "Next"}</button></span>
        </div>
        <p class="muted small" style="margin:10px 0 0">Keys: 1–${q.o.length} or A–${LETTERS[q.o.length - 1]} to ${practice && q.n === 1 ? "answer" : "choose"}${practice ? (q.n > 1 ? ", Enter to check or continue" : ", Enter to continue") : ", Enter for next"}.</p>
      </div>
      ${n > 1 ? `<div class="card"><h2>Questions</h2>
        <div class="qnav">${nav}</div>
        <p class="muted small" style="margin:10px 0 0">Filled: answered · Dot: flagged · Outline: current${practice ? " · Green/red: checked" : ""}</p>
      </div>` : ""}`;

    root.querySelectorAll(".option").forEach(b => b.addEventListener("click", () => pick(+b.dataset.oi)));
    root.querySelectorAll(".qnav button").forEach(b => b.addEventListener("click", () => go(+b.dataset.i)));
    root.querySelector("#x-prev").addEventListener("click", () => go(S.i - 1));
    root.querySelector("#x-next").addEventListener("click", next);
    root.querySelector("#x-flag").addEventListener("click", () => { S.flag[uid] = !S.flag[uid]; save(); renderRun(); });
    root.querySelector("#x-finish").addEventListener("click", askFinish);
    root.querySelector("#x-exit").addEventListener("click", () => { stopTimer(); save(); renderSetup(); window.scrollTo(0, 0); });
    const chk = root.querySelector("#x-check");
    if (chk) chk.addEventListener("click", check);
  }

  function pick(oi) {
    const uid = S.order[S.i], q = Q(uid);
    if (S.mode === "practice" && S.checked[uid]) return;
    let a = (S.ans[uid] || []).slice();
    const k = a.indexOf(oi);
    if (q.n === 1) a = k >= 0 ? [] : [oi];
    else if (k >= 0) a.splice(k, 1);
    else { if (a.length >= q.n) a.shift(); a.push(oi); }
    S.ans[uid] = a;
    // Practice mode: a single-answer question is checked on the first click, like the original quiz.
    if (S.mode === "practice" && q.n === 1 && a.length) return check();
    save(); renderRun();
  }

  function check() {
    const uid = S.order[S.i];
    if ((S.ans[uid] || []).length !== Q(uid).n) return;
    S.checked[uid] = true;
    Store.record(uid, isRight(uid));
    save(); renderRun();
    const nx = root.querySelector("#x-next"); if (nx) nx.focus();
  }

  function go(i) {
    S.i = Math.max(0, Math.min(S.order.length - 1, i));
    save(); renderRun(); window.scrollTo(0, 0);
  }

  function next() { if (S.i === S.order.length - 1) askFinish(); else go(S.i + 1); }

  function askFinish() {
    const open = S.order.filter(u => !answered(u) || (S.mode === "practice" && !S.checked[u])).length;
    const what = S.mode === "practice" ? "unchecked" : "unanswered";
    const msg = open ? `${open} question${open === 1 ? " is" : "s are"} ${what} and will count as wrong. Finish anyway?` : "Finish and see your results?";
    if (confirm(msg)) finish(false);
  }

  function finish(timedOut) {
    stopTimer();
    // Exam mode records answered questions at the end; practice mode recorded each one when it was checked.
    if (S.mode === "exam") S.order.forEach(u => { if (answered(u)) Store.record(u, isRight(u)); });
    S.done = true; S.timedOut = !!timedOut;
    save();
    if (onScreen()) renderResults();
  }

  // ---------- results ----------
  function renderResults() {
    view = "results";
    const c = CERTS[S.cert], n = S.order.length;
    // In practice mode, a question you never checked counts as wrong, like an unanswered one.
    const counted = u => isRight(u) && (S.mode === "exam" || S.checked[u]);
    const right = S.order.filter(counted).length;
    const missed = S.order.filter(u => !counted(u));

    const table = (keyOf, keys, label) => keys.map(k => {
      const sub = S.order.filter(u => keyOf(Q(u)) === k);
      if (!sub.length) return "";
      const r = sub.filter(counted).length, p = U.pct(r, sub.length);
      return `<tr><td>${label(k)}</td><td class="num">${r}/${sub.length}</td>
        <td style="width:30%"><div class="bar${p < 70 ? " low" : ""}"><span style="width:${p}%"></span></div></td></tr>`;
    }).join("");
    const groupRows = table(q => q.group, c.groups.map(g => g.k), k => {
      const g = c.groups.find(x => x.k === k);
      return U.esc(g.label) + (g.weight ? ` <span class="muted small">· ${g.weight}%</span>` : "");
    });
    const levelRows = c.levels ? table(q => q.difficulty, LEVELS, k => k[0].toUpperCase() + k.slice(1)) : "";

    const list = (reviewAll ? S.order : missed).map(u => {
      const q = Q(u), a = S.ans[u] || [], ok = counted(u);
      const opts = S.opt[u].map(oi => {
        const isC = oi < q.n, p = a.includes(oi);
        return `<li class="${isC ? "c" : ""}${p && !isC ? " p" : ""}">${U.inline(q.o[oi])}
          ${isC ? `<span class="tag ok">Correct answer</span>` : ""}${p ? `<span class="tag ${isC ? "ok" : "bad"}">Your choice</span>` : ""}</li>`;
      }).join("");
      const status = ok ? "Correct" : !a.length ? "Not answered" : S.mode === "practice" && !S.checked[u] ? "Not checked" : "Missed";
      return `<div class="review-item">
        <div class="meta"><span class="badge">${U.esc(q.id)}</span>
          <span class="badge">${c.groupWord === "Domain" ? "Domain " + q.group : q.group}</span>
          ${q.difficulty ? `<span class="badge ${q.difficulty}">${q.difficulty}</span>` : ""}
          <span class="tag ${ok ? "ok" : "bad"}">${status}</span></div>
        <strong>${U.inline(q.q)}</strong>
        <ul class="review-opts">${opts}</ul>
        <p class="muted small" style="margin:4px 0 0">${U.inline(q.why)}</p>
        <p class="muted small" style="margin:4px 0 0">Source: ${U.esc(q.ref)}${reportLink(q)}</p>
      </div>`;
    }).join("");

    root.innerHTML = `
      <h1>Results</h1>
      <p class="muted">${U.esc(c.full)} · ${U.esc(S.title)}${S.retry ? " (missed questions)" : ""} · ${S.mode === "exam" ? "timed exam" : "practice mode"}</p>
      ${S.timedOut ? `<p class="muted">Time ran out – unanswered questions count as wrong.</p>` : ""}
      <div class="card">
        <div class="score">${U.pct(right, n)}%</div>
        <p class="muted" style="margin:6px 0 0">${right} of ${n} correct · time used ${clock(S.used)}</p>
        ${c.scoreNote ? `<p class="muted small" style="margin:6px 0 0">${c.scoreNote}</p>` : ""}
        <div class="btn-row">
          ${missed.length ? `<button class="btn primary" id="x-retry">Practise the ${missed.length} missed</button>` : ""}
          <button class="btn" id="x-back">Back to Practice</button>
        </div>
      </div>
      <div class="card"><h2>Score by ${c.groupWord.toLowerCase()}</h2>
        <table class="stat-table"><tbody>${groupRows}</tbody></table>
        ${levelRows ? `<table class="stat-table" style="margin-top:12px"><tbody>${levelRows}</tbody></table>` : ""}
        <p class="muted small" style="margin:10px 0 0">Rows under 70% are shown in red: revise those first.</p>
      </div>
      <div class="card">
        <div class="chips" style="margin-bottom:6px">
          <button type="button" class="chip" id="x-rev-missed" aria-pressed="${!reviewAll}">Missed only</button>
          <button type="button" class="chip" id="x-rev-all" aria-pressed="${reviewAll}">All questions</button>
        </div>
        ${list || `<p class="muted" style="margin:8px 0 0">Nothing missed. Switch to All questions to read every explanation.</p>`}
      </div>`;

    const retry = root.querySelector("#x-retry");
    if (retry) retry.addEventListener("click", () => begin({ cert: S.cert, title: S.title, mode: "practice", uids: missed, minutes: 0, retry: true }));
    root.querySelector("#x-back").addEventListener("click", () => { settings.cert = S.cert; saveSettings(); renderSetup(); window.scrollTo(0, 0); });
    root.querySelector("#x-rev-missed").addEventListener("click", () => { reviewAll = false; renderResults(); });
    root.querySelector("#x-rev-all").addEventListener("click", () => { reviewAll = true; renderResults(); });
    window.scrollTo(0, 0);
  }

  function reportLink(q) {
    if (!CONFIG.repoUrl) return "";
    const title = q.cert === "developer" ? `CCDV-F ${q.set}, question ${q.id}: ` : `Question ${q.id}: `;
    const url = `${CONFIG.repoUrl.replace(/\/$/, "")}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent("Question: " + q.q + "\n\nWhat's wrong:\n")}`;
    return ` · <a href="${U.esc(url)}" target="_blank" rel="noopener">Report a problem</a>`;
  }

  // ---------- public ----------
  return {
    render(el) {
      root = el;
      if (S && !S.done && view === "run") renderRun();
      else if (S && S.done && view !== "setup") renderResults(); // also after the clock ran out on another tab
      else renderSetup();
    },
    onKey(e) {
      if (view !== "run" || !S || S.done || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase(), uid = S.order[S.i], q = Q(uid);
      let pos = "123456".indexOf(k);
      if (pos < 0) pos = "abcdef".indexOf(k);
      if (pos >= 0 && k.length === 1 && pos < q.o.length) { e.preventDefault(); pick(S.opt[uid][pos]); }
      else if (k === "enter" && document.activeElement?.tagName !== "BUTTON") {
        e.preventDefault();
        if (S.mode === "practice" && !S.checked[uid]) check(); else next();
      }
    }
  };
})();
