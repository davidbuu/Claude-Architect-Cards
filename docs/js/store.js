// Per-device progress in localStorage. Every access is guarded so the app
// still works when storage is blocked (private windows, file:// in some browsers).
window.Store = (() => {
  const KEY = "architect-cards.v1";
  let state = { answers: {}, settings: {}, theme: null, attempt: null };

  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = Object.assign(state, JSON.parse(raw));
  } catch (e) { /* storage unavailable */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
  }

  return {
    // answers[id] = { seen, correct, last: true|false }
    record(id, isCorrect) {
      const a = state.answers[id] || { seen: 0, correct: 0, last: null };
      a.seen++; if (isCorrect) a.correct++; a.last = isCorrect;
      state.answers[id] = a; save();
    },
    answer(id) { return state.answers[id]; },
    wrongIds() { return Object.keys(state.answers).filter(id => state.answers[id].last === false); },
    forget(ids) { ids.forEach(id => { delete state.answers[id]; }); save(); },
    getSettings() { return state.settings || {}; },
    setSettings(s) { state.settings = s; save(); },
    getTheme() { return state.theme; },
    setTheme(t) { state.theme = t; save(); },
    // The current Practice attempt (one at a time), or null.
    getAttempt() { return state.attempt || null; },
    setAttempt(x) { state.attempt = x || null; save(); }
  };
})();
