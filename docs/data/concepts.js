// Concept cards, condensed from the course notes. body is trusted HTML.
window.CONCEPTS = [
  // ---------- M1 ----------
  {
    id: "m1-four-properties", module: "M1", title: "The four AI properties",
    summary: "Forces you design around, not flaws to fix.",
    body: `<table><tr><th>Property</th><th>Weak at</th><th>Mitigation</th></tr>
<tr><td>Next-token prediction</td><td>Precise specifics: names, dates, citations, stats</td><td>Citations, generator-verifier loops, tool lookups</td></tr>
<tr><td>Knowledge</td><td>Rare, niche, contested, fast-changing topics</td><td>RAG, web search, tools, MCP – external source of truth</td></tr>
<tr><td>Working memory</td><td>Anything outside the context window (hard edge)</td><td>Progressive loading, chunking, front-load key info</td></tr>
<tr><td>Steerability</td><td>Vague instructions, long chains, exact math</td><td>System prompts, structured outputs, code execution, restate the goal</td></tr></table>
<p>Design consequences: <strong>non-determinism</strong> → evals · <strong>finite context</strong> → context strategy · <strong>confidence ≠ correctness</strong> → human-in-the-loop · <strong>knowledge boundaries</strong> → retrieval and tools.</p>`
  },
  {
    id: "m1-platform-layers", module: "M1", title: "Three platform layers",
    summary: "Not alternatives – every deployment has all three.",
    body: `<table><tr><th>Layer</th><th>Question</th><th>Examples</th><th>Chosen for</th></tr>
<tr><td>Entry point</td><td>Who reaches Claude?</td><td>Claude.ai, Claude Code, custom app</td><td>The user and the work</td></tr>
<tr><td>Build-time interface</td><td>How does code reach Claude?</td><td>API, SDKs, MCP, Agent SDK</td><td>The engineering team</td></tr>
<tr><td>Delivery route</td><td>Where does the request run?</td><td>Anthropic, Bedrock, Vertex AI, Foundry</td><td>Cloud commitments and compliance</td></tr></table>
<p>Decide in this order. Picking an entry point before naming the user is a common, avoidable error.</p>`
  },
  {
    id: "m1-primitives", module: "M1", title: "The seven primitives",
    summary: "Every pattern is an assembly of these. Use the fewest necessary.",
    body: `<ul><li><strong>Tools</strong> – act</li><li><strong>MCP</strong> – connect (same tools from many clients)</li><li><strong>Subagents</strong> – isolate / parallelize</li><li><strong>Hooks</strong> – guarantee (deterministic, can't be skipped)</li><li><strong>Skills</strong> – package a procedure (versioned)</li><li><strong>Agent Teams</strong> – coordinate peers</li><li><strong>Dynamic Workflows</strong> – compose at runtime</li></ul>
<p>Workflow = steps wired in your code · Agent = model chooses its own tool sequence · Multi-agent = orchestrator delegating to subagents.</p>`
  },
  {
    id: "m1-decomposition", module: "M1", title: "Decomposition: Claude / systems / humans",
    summary: "Ask where the four properties argue for Claude over the system that already does it right.",
    body: `<ul><li><strong>Claude:</strong> language understanding, summarizing, drafting, planning, tool-mediated action.</li><li><strong>Existing systems:</strong> anything already paid to make reliable – rule engines, databases of record, live state, deterministic computation.</li><li><strong>Humans:</strong> judgment calls, exceptions, approvals, where being right beats being fast.</li></ul>
<p><strong>Delegation lens:</strong> reversibility · stakes · accountability. Over-assigning to Claude is the most common, most expensive early mistake.</p>`
  },
  {
    id: "m1-patterns", module: "M1", title: "Augmented LLM vs workflow vs agent",
    summary: "Choosing a pattern = choosing how much autonomy to grant.",
    body: `<table><tr><th>Pattern</th><th>Control flow</th><th>Use when</th></tr>
<tr><td>Augmented LLM</td><td>One bounded call; your code wires it</td><td>Well-defined, verifiable, no need to split</td></tr>
<tr><td>Workflow</td><td>Named steps in your code</td><td>Steps known in advance, error cost real, observability matters</td></tr>
<tr><td>Agent</td><td>Inside the model</td><td>Path can't be enumerated AND bad output is recoverable</td></tr></table>
<p>Agents need constrained tools, turn budgets, permissions and stopping criteria. "Unsure" is not a reason to pick an agent.</p>`
  },
  {
    id: "m1-subpatterns", module: "M1", title: "Four workflow sub-patterns",
    summary: "Pick the simplest that meets error tolerance; escalate only on measured evidence.",
    body: `<ul><li><strong>Chaining</strong> – step 2 consumes step 1 (extract → classify → summarize).</li><li><strong>Routing</strong> – a classifier picks the downstream path.</li><li><strong>Parallelization</strong> – independent sub-tasks run concurrently, results aggregated.</li><li><strong>Evaluator-optimizer</strong> – draft, evaluate, revise until the criterion or retry limit is met.</li></ul>`
  },
  {
    id: "m1-five-factors", module: "M1", title: "Five pattern-selection factors",
    summary: "Walk them in order – the first factor that rules a pattern out decides.",
    body: `<ol><li><strong>Predictability</strong> – can you enumerate the steps?</li><li><strong>Error cost</strong> – retry, audit or lawsuit?</li><li><strong>Observability</strong> – can ops see what happened and why?</li><li><strong>Latency budget</strong> – user-visible deadline?</li><li><strong>Cost</strong> – tokens per request at volume?</li></ol>
<p>Agents don't automatically cost more – design drives cost, not the pattern label.</p>`
  },
  {
    id: "m1-multi-agent", module: "M1", title: "Orchestrator and subagents",
    summary: "Fan-out for work that exceeds one context; validate coverage, don't assume it.",
    body: `<ul><li>Subagent failure → usually <strong>recoverable</strong> (retry, re-route, flag the gap).</li><li>Orchestrator failure → usually <strong>not recoverable</strong> → protect state, checkpoint.</li><li><strong>Coverage check:</strong> results returned must equal units dispatched.</li><li>Propagate a <strong>shared trace ID</strong>; define a conflict-resolution rule.</li><li>Human gate before irreversible actions; sample low-stakes ones.</li></ul>`
  },
  {
    id: "m1-reference-architectures", module: "M1", title: "Five reference architectures",
    summary: "References, not blueprints. Most common mistake: retrieval for live state.",
    body: `<table><tr><th>Architecture</th><th>Typical failure</th></tr>
<tr><td>Agent</td><td>Unbounded autonomy, no turn limit, no review on state-changing tools</td></tr>
<tr><td>RAG</td><td>Used for live state (orders, inventory)</td></tr>
<tr><td>Document processing (evaluator-optimizer)</td><td>No exception path for low-confidence extractions</td></tr>
<tr><td>Ticket triage (routing)</td><td>Retrieval instead of the transactional API; no human escalation</td></tr>
<tr><td>Coding agent</td><td>Commits without review; no per-language regression evals</td></tr></table>
<p>Retrieval for <strong>stable knowledge</strong>, tool calls for <strong>live state</strong>. Similarity is not truth.</p>`
  },
  {
    id: "m1-rag", module: "M1", title: "RAG chunking and indexing",
    summary: "Chunk by source structure; index by how queries are phrased.",
    body: `<p><strong>Chunking:</strong> fixed-size (homogeneous text) · semantic (prose, self-contained chunks) · hierarchical (contracts, manuals, policies).</p>
<p><strong>Indexing:</strong> dense (meaning, paraphrase) · sparse/BM25 (exact IDs, codes, citations) · hybrid (mixed queries – the usual case), merged with <strong>reciprocal rank fusion</strong>.</p>
<p>Trade-off triangle: retrieval quality · latency · maintenance. Measure retrieval against a labeled set.</p>`
  },
  {
    id: "m1-context-strategy", module: "M1", title: "Context strategies",
    summary: "The context window is a ceiling, not a target. Progressive is the usual default.",
    body: `<table><tr><th>Strategy</th><th>Good for</th><th>Breaks down</th></tr>
<tr><td>Monolithic</td><td>Bounded tasks, stable prefixes (caching)</td><td>Growing conversations; silent budget killer</td></tr>
<tr><td>Progressive</td><td>Multi-turn, agent loops</td><td>Long-range coherence, harder debugging</td></tr>
<tr><td>Retrieval</td><td>Large KBs, citations</td><td>Cross-doc synthesis, recall failures</td></tr>
<tr><td>Compaction</td><td>Long-running sessions</td><td>Drops load-bearing detail; one-way</td></tr></table>
<p>Strategy and sizing are separate decisions. Measure tokens with the <code>usage</code> field.</p>`
  },
  {
    id: "m1-model-selection", module: "M1", title: "Model selection and evals",
    summary: "Start with Sonnet. A model swap is a release.",
    body: `<ul><li>Move up to <strong>Opus</strong> only when an eval shows Sonnet misses the bar; down to <strong>Haiku</strong> only when an eval confirms the trade-off.</li><li>Gate every swap: curated test set · grading function · <strong>delta threshold set before running</strong>.</li><li>Eval per category – averages hide partial migrations.</li><li>Not choosing a model = choosing the most expensive one.</li></ul>
<p><strong>Extended thinking:</strong> billed as output tokens, adds latency – enable only for a measured accuracy gap.</p>`
  },
  {
    id: "m1-prompting", module: "M1", title: "Prompting as architecture",
    summary: "At scale, ambiguity is a defect multiplied across every request.",
    body: `<ul><li>Enterprise system prompt: <strong>role and scope · constraints · output contract</strong>.</li><li>Templates: fixed scaffolding + slots, so filling a slot can't remove a constraint.</li><li>Technique ladder: <strong>zero-shot → few-shot → chain-of-thought</strong>, lightest that works.</li><li>Prompt before fine-tuning: prompt → tools/retrieval → stronger pattern → fine-tune.</li><li>An underspecified guardrail is worse than a missing one.</li></ul>`
  },
  {
    id: "m1-caching-skills", module: "M1", title: "Prompt caching and Skills",
    summary: "Static before dynamic, always. Versioned reuse is the control.",
    body: `<ul><li>Caching matches a <strong>stable prefix</strong> – fixed content first, per-request content last.</li><li>Choose TTL by call frequency; cache writes cost extra, so rare calls may never pay off.</li><li><strong>Prompt library:</strong> fragments within one team, light governance.</li><li><strong>Skill:</strong> versioned SKILL.md + scripts, distributed across teams, with approval and rollback.</li></ul>`
  },
  {
    id: "m1-build-interfaces", module: "M1", title: "API, SDK, MCP, Agent SDK",
    summary: "They layer on each other – pick by request shape.",
    body: `<ul><li><strong>One request / one response</strong> → API or SDK (SDK is the default).</li><li><strong>Same tools from 2+ clients</strong> → MCP. With one client it's overhead.</li><li><strong>Multi-turn action inside your own product</strong> → Agent SDK (the Claude Code loop).</li></ul>
<p>MCP vs API tool use: MCP exposes tools across clients; tool use is how Claude calls a tool within a request.</p>`
  },
  {
    id: "m1-claude-code-layers", module: "M1", title: "Claude Code: shaping vs governing",
    summary: "Shaping decides what it knows; governing decides what it may touch.",
    body: `<p><strong>Shaping:</strong> CLAUDE.md (loaded at start) · Skills (on demand) · Subagents (isolated context) · MCP servers.</p>
<p><strong>Governing:</strong> Hooks (deterministic gates) · Permission modes · Sandboxing.</p>
<p>Permission modes: <code>default</code> · <code>acceptEdits</code> · <code>plan</code> · <code>auto</code> · <code>dontAsk</code> (locked-down CI) · <code>bypassPermissions</code> (containers only).</p>`
  },
  {
    id: "m1-regulated", module: "M1", title: "Regulated-industry constraints",
    summary: "Compliance eliminates options before cost or ergonomics.",
    body: `<table><tr><th>Constraint</th><th>Usually survives review</th></tr>
<tr><td>Attorney-client privilege</td><td>API/SDK behind the firm's app + gateway; the firm owns the audit trail</td></tr>
<tr><td>HIPAA</td><td>BAA covering that specific configuration</td></tr>
<tr><td>GDPR / residency</td><td>Bedrock or Vertex with region pinned</td></tr>
<tr><td>FedRAMP</td><td>Claude for Government, Bedrock GovCloud, Vertex Assured Workloads</td></tr>
<tr><td>Internal policy</td><td>The CSP the CIO has approved</td></tr></table>`
  },
  // ---------- M2 ----------
  {
    id: "m2-eval-workflow", module: "M2", title: "Eval workflow and grading ladder",
    summary: "Write evals before production code; keep them current.",
    body: `<ol><li>Define the task</li><li>Build the golden dataset (incl. edge and adversarial cases)</li><li>Run automated checks</li><li>Score with a judge</li><li>Interpret and act (per category, not just the mean)</li></ol>
<p><strong>Ladder:</strong> code-based → LLM judge (rubric, constrained verdicts, calibrated, different model) → human review. Thresholds come from the business requirement.</p>`
  },
  {
    id: "m2-poc-gap", module: "M2", title: "POC → production gap",
    summary: "Cost, latency, reliability and failure modes are invisible in a demo.",
    body: `<ul><li>Model cost from the <strong>distribution</strong>, not the average (tails can be 80% of spend).</li><li>Design for <strong>p95</strong>, not the median.</li><li>Prompt caching is the biggest lever for long, stable prompts.</li><li>Pin model versions; keep an update runbook.</li></ul>`
  },
  {
    id: "m2-reliability", module: "M2", title: "Reliability controls",
    summary: "Build them in from the start – retrofitting is much harder.",
    body: `<table><tr><th>Control</th><th>Where</th><th>Job</th></tr>
<tr><td>Exponential backoff</td><td>Near the API call</td><td>Retry 429 / timeout / 5xx with capped waits</td></tr>
<tr><td>Circuit breaker</td><td>Service boundary</td><td>Fail fast when a dependency degrades</td></tr>
<tr><td>Fallback chain</td><td>Orchestration layer</td><td>Route to an alternative model or response</td></tr></table>`
  },
  {
    id: "m2-feasibility", module: "M2", title: "Sizing and feasibility verdicts",
    summary: "A verdict plus the constraints that make it true.",
    body: `<p><strong>Size:</strong> volume (from the business owner) × token budget × tier → monthly cost; then sensitivity analysis.</p>
<ul><li><strong>Feasible as scoped</strong> – state the assumptions.</li><li><strong>Feasible with constraints</strong> – document each load-bearing constraint and its failure mode.</li><li><strong>Not feasible</strong> – name the disqualifier and the scope changes that would flip it.</li></ul>
<p>ROI: measured baseline → projected state (same unit) − run cost → payback and sensitivity.</p>`
  },
  {
    id: "m2-integration-layers", module: "M2", title: "Five enterprise integration layers",
    summary: "Compliance first; the others work within what survives.",
    body: `<ol><li><strong>Compliance</strong> – which routes survive</li><li><strong>Identity</strong> – verified server-side, injected into the system prompt</li><li><strong>Authorization</strong> – existing access model governs Claude too</li><li><strong>Data handling</strong> – minimum necessary; context is not a governance boundary</li><li><strong>Observability</strong> – request, response, context, outcome</li></ol>
<p>Multi-tenant: one <strong>Workspace</strong> per tenant (or tenant group) for isolation and attribution.</p>`
  },
  {
    id: "m2-ab-testing", module: "M2", title: "A/B testing and shadow testing",
    summary: "Fix the primary metric and sample size before the run.",
    body: `<ul><li>Falsifiable hypothesis with treatment, metric, threshold and constraints.</li><li>Random, per-user-consistent assignment.</li><li>Sample size from effect size, baseline and confidence – LLM variance needs more.</li><li>Statistical ≠ practical significance; check secondary metrics.</li><li><strong>Shadow test</strong> when one bad output is too risky or traffic is low (often required in regulated settings).</li></ul>`
  },
  {
    id: "m2-observability", module: "M2", title: "Observability and failure taxonomy",
    summary: "LLM systems don't crash – they drift subtly.",
    body: `<p><strong>Layers:</strong> request tracing → metric aggregation (per-request decomposition) → anomaly detection → change attribution (model drift / data drift / model update).</p>
<p><strong>Classify before fixing:</strong> prompt failure → fix the prompt · hallucination → grounding · model mismatch → eval-gated selection · orchestrator failure → spanning trace.</p>
<p>Build a translation layer to business KPIs at design time.</p>`
  },
  // ---------- M3 ----------
  {
    id: "m3-safety-layers", module: "M3", title: "Four safety layers",
    summary: "Training reduces broad harm; your deployment rules are yours to enforce.",
    body: `<table><tr><th>Layer</th><th>Covers</th><th>Blind spot</th></tr>
<tr><td>Trained behavior (Anthropic)</td><td>Broad harm classes</td><td>Your domain policy</td></tr>
<tr><td>System prompt</td><td>Role, tone, stated constraints</td><td>Instructions are not enforcement</td></tr>
<tr><td>Screening</td><td>Disallowed content</td><td>Side-effecting actions, novel attacks</td></tr>
<tr><td>Action authorization</td><td>Is this action allowed for this caller?</td><td>Content quality and fairness</td></tr></table>
<p>Constitution priority: broadly safe → ethical → guideline-compliant → genuinely helpful.</p>`
  },
  {
    id: "m3-guarded-path", module: "M3", title: "The guarded request path",
    summary: "Three control points, each with a chosen failure direction.",
    body: `<p>Request → <strong>input screening</strong> → model → <strong>output screening</strong> → <strong>tool-call authorization</strong> → response. Log every block.</p>
<ul><li>Model-based checks for fuzzy patterns (jailbreaks, toxicity); deterministic for crisp rules (blocklists, schemas, authorization).</li><li>Screen retrieved content and tool outputs too – indirect injection is the dominant vector.</li><li>Operator-built controls: <strong>fail closed</strong> where a wrong pass causes harm.</li></ul>`
  },
  {
    id: "m3-risks", module: "M3", title: "Risk categories and Skill supply chain",
    summary: "Walk the request and data paths; every risk needs a control, an owner and evidence.",
    body: `<ul><li>Direct prompt injection · indirect prompt injection · token-budget exhaustion · tool/action abuse · data exposure (incl. logs).</li></ul>
<p><strong>Skills:</strong> audit the bundle against its stated purpose (network, shell, file, credential access) → approve / reject / remediate; run sandboxed with least privilege; use trusted, signed sources.</p>`
  },
  {
    id: "m3-fairness", module: "M3", title: "Fairness and transparency",
    summary: "Instrument where skew can enter; log so any decision can be reconstructed.",
    body: `<p><strong>Injection points:</strong> retrieval corpus · prompt framing · few-shot examples · downstream routing.</p>
<table><tr><th>Audience</th><th>Needs</th></tr>
<tr><td>Affected user</td><td>A reason they can act on</td></tr>
<tr><td>Regulator</td><td>Consistent treatment, queryable record</td></tr>
<tr><td>Build team</td><td>Full trace to debug</td></tr></table>
<p>Break metrics down per subgroup – averages hide concentrated harm.</p>`
  },
  {
    id: "m3-review-routing", module: "M3", title: "Human-review routing",
    summary: "Route by stakes, not volume.",
    body: `<p><strong>Rule:</strong> route when <em>low confidence</em> AND (<em>irreversible</em> OR <em>high cost</em>). Reversibility and cost set the stakes; calibrated confidence sets volume.</p>
<ul><li>Pre-action approval – nothing irreversible unreviewed; slow.</li><li>Post-action audit – fast; reversible, low-cost only.</li><li>Sampled review – monitors the system, not individual outcomes.</li></ul>
<p>Show reviewers inputs, output and flag reason. Too much volume causes consent fatigue.</p>`
  },
  {
    id: "m3-control-register", module: "M3", title: "Compliance control register",
    summary: "Obligation → control → owner → evidence artifact.",
    body: `<p>A compliant route is a prerequisite, not proof. Reviewers accept <strong>evidence the control is live</strong>: signed BAA + enabled config, authorization record, data-flow record, a sample reconstruction from the live log.</p>
<p>Revalidate on a schedule – configs drift. Training exclusion ≠ no retention.</p>`
  },
  // ---------- M4 ----------
  {
    id: "m4-discovery", module: "M4", title: "Structured discovery",
    summary: "Listen → translate → write down. Experience words mean dig deeper.",
    body: `<p><strong>Four question categories:</strong> must do · must not do · must cost · must prove.</p>
<p><strong>Translation table:</strong> stakeholder statement → implied constraint → architectural decision → assumption to confirm.</p>
<p>A requirement traces to something said; an unsourced assumption is the most dangerous kind.</p>`
  },
  {
    id: "m4-tradeoffs", module: "M4", title: "Tradeoff framing",
    summary: "Make a decision possible – don't deliver a verdict.",
    body: `<ol><li>What do we gain?</li><li>What do we give up?</li><li><strong>What would reversing it later cost?</strong> (most often skipped)</li><li>Regulated: what does it do to compliance posture?</li></ol>
<p>Lead with the business outcome, state limits honestly, and equip the stakeholder to defend the choice.</p>`
  },
  {
    id: "m4-feedback-loop", module: "M4", title: "Feedback loops and SLAs",
    summary: "Monitoring is not a feedback loop.",
    body: `<p><strong>Signals → Triage → Decide → Act → Review</strong>, each signal mapped to a trigger, an owner and an action.</p>
<p><strong>SLA:</strong> what's measured, what's a breach, what happens. Thresholds trace to UX (latency), business criticality (availability), evals (quality).</p>
<p>Regulated checkpoints run on schedule even when nothing is wrong. Cost is the expectation that breaks most often after launch.</p>`
  },
  {
    id: "m4-documentation", module: "M4", title: "Documentation for handoff and audit",
    summary: "Can a competent architect who wasn't in the room make a safe change?",
    body: `<ul><li><strong>Handoff recipient:</strong> decisions + rejected alternatives + why.</li><li><strong>Compliance reviewer:</strong> control register with evidence.</li><li><strong>Returning architect:</strong> dated decisions, labeled assumptions, open items with owners.</li></ul>
<p>A diagram shows what; only the rationale shows why.</p>`
  },
  {
    id: "m4-outcome", module: "M4", title: "Entry-point map and outcome document",
    summary: "Value legible beyond the build team.",
    body: `<p><strong>Entry-point-responsibility map:</strong> which route owns which task and why – written before integration. Set regions explicitly; global defaults break residency.</p>
<p><strong>Outcome document:</strong> use case + scope · metric before · metric after (same definition) · auditable control · measurement owner · reuse potential.</p>`
  },
  // ---------- M5 ----------
  {
    id: "m5-team-setup", module: "M5", title: "Team setup and rollout",
    summary: "Shared config, champions then batches, spend posture before the first bill.",
    body: `<ul><li><strong>Shared configuration:</strong> project CLAUDE.md, agreed tools/MCP servers, permission posture.</li><li><strong>Rollout:</strong> one champion per department, then batches.</li><li><strong>Spend posture:</strong> model defaults, allowlists, effort guidance, spend/rate/per-user caps.</li></ul>`
  },
  {
    id: "m5-skills-distribution", module: "M5", title: "Skills distribution mechanisms",
    summary: "Who must reach it, and who must be able to update or revoke it?",
    body: `<table><tr><th>Mechanism</th><th>Best when</th><th>Rollback</th></tr>
<tr><td>Org-provisioned Skill</td><td>Everyone in the org</td><td>None – manual re-upload</td></tr>
<tr><td>Plugin (group/org)</td><td>Specific teams, governed rollout</td><td>Versioned updates from a repo</td></tr>
<tr><td>Project Skill (.claude/skills/)</td><td>One team's conventions</td><td>Rolls back with the repo</td></tr>
<tr><td>API Skill</td><td>Called programmatically</td><td>Explicit version pinning</td></tr></table>`
  },
  {
    id: "m5-diligence", module: "M5", title: "Diligence and the verification checklist",
    summary: "Raise the workflow bar without lowering the quality bar.",
    body: `<p>Checklist for AI-generated work: <strong>correctness · security · maintainability · human understanding</strong>. Automate with tests and evals.</p>
<p>The author must be able to explain what shipped and why. Green tests are not understanding.</p>`
  },
  {
    id: "m5-runbook", module: "M5", title: "Symptom → cause runbook",
    summary: "Teach the path so the team only needs you for new problems.",
    body: `<table><tr><th>Symptom</th><th>Likely cause</th></tr>
<tr><td>Gradual quality decline, no code change</td><td>Model/prompt change or retrieval drift</td></tr>
<tr><td>Latency spike</td><td>Context growth, slow tool, cache stopped hitting</td></tr>
<tr><td>Intermittent tool failures</td><td>Auth, rate limits, unhandled error path</td></tr>
<tr><td>Cost up, usage flat</td><td>Model tier creep or caching regression</td></tr></table>`
  }
];
