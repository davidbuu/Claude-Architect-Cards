// Small DOM helpers shared by all screens.
window.U = {
  esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },
  // Backticks → <code>, after escaping. For plain-text content like questions.
  inline(s) {
    return U.esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
  },
  shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  },
  MODULES: {
    M1: "Platform & Solution Design",
    M2: "Enterprise Integration & Production",
    M3: "Responsible AI, Safety & Risk",
    M4: "Stakeholders, Lifecycle & GTM",
    M5: "Team Enablement & Operations"
  },
  pct(n, d) { return d ? Math.round((n / d) * 100) : 0; }
};
