// Generated from the module glossaries in 'Claude Certified Architect RAW Data'.
window.TERMS = [
    {
        "id":  "inference-geo",
        "term":  "`inference_geo`",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Claude API parameter pinning inference geography (\"us\" / \"global\")"
                     }
                 ]
    },
    {
        "id":  "4d-ai-fluency-competencies",
        "term":  "4D AI Fluency competencies",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "the module uses <strong>Delegation</strong> (04 Decomposition) and <strong>Description</strong> (09 Prompting as Architecture)"
                     }
                 ]
    },
    {
        "id":  "5xx-errors",
        "term":  "5xx errors",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "HTTP 500–599 server-side failures (500 Internal Server Error, 503 Service Unavailable, <strong>529 Overloaded</strong>). Usually transient → retry with backoff. Distinct from 4xx (client-side)."
                     }
                 ]
    },
    {
        "id":  "adaptive-thinking",
        "term":  "Adaptive thinking",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Extended thinking where the <strong>model decides</strong> whether and how much to think per request (long on hard problems, none on trivial ones). Steered with an <strong>effort level</strong>, not a token budget. Recommended on current models; the only control on the newest."
                     }
                 ]
    },
    {
        "id":  "api",
        "term":  "API",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Direct way to send requests to Claude from your code with full control over prompt, model, parameters, response handling. You build everything around it (UI, history, error handling, logging). Max flexibility ↔ owning the infrastructure."
                     }
                 ]
    },
    {
        "id":  "authoritative",
        "term":  "Authoritative",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "The source you've agreed to treat as correct (system of record, live policy table, current price list). An authoritative answer comes from that source, not the model's recollection."
                     }
                 ]
    },
    {
        "id":  "baa-business-associate-agreement",
        "term":  "BAA (Business Associate Agreement)",
        "modules":  [
                        "M2",
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "HIPAA contract with a vendor handling PHI, specifying safeguards. For Claude, <strong>coverage is configuration-specific</strong> – same surface may be covered on one route and not another. Check by configuration, not product."
                     },
                     {
                         "module":  "M3",
                         "text":  "HIPAA contract permitting a vendor to process PHI for a covered entity, defining safeguards and liabilities. Without it, handling PHI through the vendor is non-compliant <strong>regardless of technical controls</strong>."
                     }
                 ]
    },
    {
        "id":  "batch-api",
        "term":  "Batch API",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "async processing at a discount (e.g. 50%, up to 100,000 requests/batch)"
                     }
                 ]
    },
    {
        "id":  "caching",
        "term":  "Caching",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Stores reusable prompt content so it isn't reprocessed each request; best with long, stable system prompts; cuts cost and latency; the response is identical to an uncached one."
                     }
                 ]
    },
    {
        "id":  "champion-per-department-rollout",
        "term":  "Champion-per-department rollout",
        "modules":  [
                        "M5"
                    ],
        "defs":  [
                     {
                         "module":  "M5",
                         "text":  "one champion per team proves the workflow first, then seeds adoption batch by batch."
                     }
                 ]
    },
    {
        "id":  "circuit-breaker",
        "term":  "Circuit breaker",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Monitors a dependency's error rate; above threshold, blocks requests for a cooldown so one degraded component doesn't consume the caller's capacity. Sits at the <strong>service boundary</strong> (retries: near the API call; fallbacks: orchestration layer)."
                     }
                 ]
    },
    {
        "id":  "claude-agent-sdk",
        "term":  "Claude Agent SDK",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Managed agent runtime (<code>@anthropic-ai/claude-agent-sdk</code>, TypeScript and Python) exposing the <strong>same agent loop that powers Claude Code</strong> (iteration, tool execution, observation, termination) so partners can embed an agent in their own product. Distinct from the Anthropic SDK (thin wrapper, no agent loop)."
                     }
                 ]
    },
    {
        "id":  "claude-code",
        "term":  "Claude Code",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Agentic coding tool (reads files, edits code, runs commands, multi-step engineering) under configurable permissions. CLI, IDE plugins, desktop app, web (claude.ai/code). Customizable via CLAUDE.md, skills, subagents, hooks, MCP servers, permission settings."
                     }
                 ]
    },
    {
        "id":  "claude-ai",
        "term":  "Claude.ai",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "End-user chat product (web, mobile, Claude Desktop). Conversations, files, Projects, connectors. No code. Entry point for <strong>users, not builders</strong>."
                     }
                 ]
    },
    {
        "id":  "compaction",
        "term":  "Compaction",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "periodic summarization of accumulated context"
                     }
                 ]
    },
    {
        "id":  "consent-fatigue",
        "term":  "Consent fatigue",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Oversight breakdown when a reviewer must approve too many actions and approves almost everything without real review; the failure mode of routing every decision to a human."
                     }
                 ]
    },
    {
        "id":  "constitution",
        "term":  "Constitution",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Anthropic's written document used in training to shape Claude's values and behavior; priority order <strong>broadly safe → ethical → compliant with guidelines → genuinely helpful</strong>. Doesn't encode any deployment's domain policy."
                     }
                 ]
    },
    {
        "id":  "control-register",
        "term":  "Control register",
        "modules":  [
                        "M3",
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Table mapping each compliance obligation to its <strong>technical control, accountable owner, evidence artifact</strong> – auditable as a register, not asserted as a narrative."
                     },
                     {
                         "module":  "M4",
                         "text":  "Maps each regulatory obligation to a technical control, owner, and inspectable evidence artifact; in documentation it becomes the living record governing production life."
                     }
                 ]
    },
    {
        "id":  "corpus",
        "term":  "Corpus",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "The body of documents a retrieval system searches (KB, policies, manuals, past tickets). Indexed ahead of time → suits stable reference material, not live state."
                     }
                 ]
    },
    {
        "id":  "csp-delivery-route",
        "term":  "CSP delivery route",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Cloud Service Provider route API traffic takes to Claude: api.anthropic.com, AWS Bedrock, GCP Vertex AI, Microsoft Foundry. Determines billing, authentication, region, contract – <strong>not model behavior</strong>."
                     }
                 ]
    },
    {
        "id":  "data-residency",
        "term":  "Data residency",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Data processed and stored within a specified region, <strong>including copies in logs and caches</strong>."
                     }
                 ]
    },
    {
        "id":  "data-residency-pinning",
        "term":  "Data-residency pinning",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Configuring model execution in a specified region. Implemented at the <strong>delivery-route level</strong> on CSP integrations; set at the integration layer and <strong>verified at request time</strong>, not assumed from the entry point."
                     }
                 ]
    },
    {
        "id":  "decision-log-with-rationale",
        "term":  "Decision log (with rationale)",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Records each choice plus the <strong>rejected alternatives</strong> and the <strong>tradeoff resolved</strong>, so a successor doesn't reverse a load-bearing choice for an understandable wrong reason."
                     }
                 ]
    },
    {
        "id":  "decision-logging",
        "term":  "Decision logging",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Capturing inputs, retrieved context, model output and routing per decision, keyed for replay and explanation."
                     }
                 ]
    },
    {
        "id":  "deployment-lifecycle",
        "term":  "Deployment lifecycle",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "discovery → design → handoff → monitoring → iteration."
                     }
                 ]
    },
    {
        "id":  "deterministic-rule",
        "term":  "Deterministic rule",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Same input → same output, every time, no variation."
                     }
                 ]
    },
    {
        "id":  "discovery",
        "term":  "Discovery",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Structured elicitation: <strong>listen, translate, write down</strong> → requirements, assumptions, constraints the design can be built and measured against."
                     }
                 ]
    },
    {
        "id":  "documentation-completeness",
        "term":  "Documentation completeness",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Test: can a competent Architect who wasn't in the room make a <strong>safe change</strong> after reading it? Requires decision, rejected alternatives, tradeoff, owner, evidence artifact, assumptions labeled."
                     }
                 ]
    },
    {
        "id":  "dpa-data-processing-agreement",
        "term":  "DPA (Data Processing Agreement)",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Controller–processor contract: processing scope, security obligations, sub-processors, breach notification."
                     }
                 ]
    },
    {
        "id":  "entry-point-responsibility-map",
        "term":  "Entry-point-responsibility map",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Which Claude entry point (direct API, Claude Code, Bedrock, Vertex, Foundry) owns which task and why, written <strong>before integration begins</strong>."
                     }
                 ]
    },
    {
        "id":  "escalation-path",
        "term":  "Escalation path",
        "modules":  [
                        "M5"
                    ],
        "defs":  [
                     {
                         "module":  "M5",
                         "text":  "who handles what, and when an operational issue leaves the team."
                     }
                 ]
    },
    {
        "id":  "eval",
        "term":  "Eval",
        "modules":  [
                        "M1",
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Structured test set measuring whether a model performs well enough on a defined task: inputs + expected outputs/criteria → comparable score across model versions, prompts, configs. Decides improvement vs. regression <strong>before production</strong>."
                     },
                     {
                         "module":  "M2",
                         "text":  "Structured test set (inputs + expected outputs/criteria) producing comparable scores across versions, prompts, configs; decides improvement vs. regression before production."
                     }
                 ]
    },
    {
        "id":  "evidence-artifact",
        "term":  "Evidence artifact",
        "modules":  [
                        "M3",
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Concrete proof a control is live: signed agreement, configuration screen, authorization record, returning log query. A control in a design doc without an artifact is a <strong>claim, not proof</strong>."
                     },
                     {
                         "module":  "M4",
                         "text":  "Concrete proof a control operates (signed agreement, config screen, authorization record, returned log query)."
                     }
                 ]
    },
    {
        "id":  "exponential-backoff",
        "term":  "Exponential backoff",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Retry strategy with successively longer waits (typically doubling)."
                     }
                 ]
    },
    {
        "id":  "extended-thinking",
        "term":  "Extended thinking",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Model works through a problem in a separate block of thinking tokens before answering. Helps where one-shot answers skip steps. <strong>Billed as output tokens</strong>, adds latency. Controlled via a thinking-token budget (older models) or adaptive thinking (current)."
                     }
                 ]
    },
    {
        "id":  "fail-open-vs-fail-closed",
        "term":  "Fail open vs. fail closed",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "How a guardrail behaves when it errors: open passes traffic unscreened; closed blocks until healthy. For safety controls, <strong>fail closed</strong> deliberately."
                     }
                 ]
    },
    {
        "id":  "fan-out-coverage-check",
        "term":  "Fan-out / coverage check",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "results returned must equal units dispatched"
                     }
                 ]
    },
    {
        "id":  "fedramp",
        "term":  "FedRAMP",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "US classification (<strong>low, moderate, high</strong>) setting the security controls a cloud service must meet for government workloads; the route must be authorized <strong>at or above</strong> the workload's level."
                     }
                 ]
    },
    {
        "id":  "feedback-loop",
        "term":  "Feedback loop",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Decision layer above observability: <strong>Signals → Triage → Decide → Act → Review</strong>, mapping each signal to trigger, owner, action."
                     }
                 ]
    },
    {
        "id":  "four-properties",
        "term":  "Four properties",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "next-token prediction, knowledge, working memory, steerability"
                     }
                 ]
    },
    {
        "id":  "gdpr",
        "term":  "GDPR",
        "modules":  [
                        "M2",
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "EU/EEA personal-data regulation: lawful basis, data-subject rights, controller/processor obligations, fines up to <strong>4% of global annual turnover</strong>."
                     },
                     {
                         "module":  "M3",
                         "text":  "EU law on collecting, processing, storing, transferring personal data of people in the EU/EEA; lawful basis, data minimization, protection, individual rights."
                     }
                 ]
    },
    {
        "id":  "generator-verifier-loop",
        "term":  "Generator-verifier loop",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Output checked by a second pass (deterministic code or a second model call) before downstream use; compensating control where precision exceeds single-pass reliability."
                     }
                 ]
    },
    {
        "id":  "governance-table",
        "term":  "Governance table",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Pre-launch table mapping each production signal to review trigger, Architect action, scheduled regulated checkpoint. <strong>Must exist before launch.</strong>"
                     }
                 ]
    },
    {
        "id":  "hallucination-rate",
        "term":  "Hallucination rate",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "% of responses with invented/inferred info not supported by input, source data, or allowed logic."
                     }
                 ]
    },
    {
        "id":  "hipaa",
        "term":  "HIPAA",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "US federal law protecting health information (PHI); requires a BAA with vendors processing PHI. Drives delivery through a <strong>HIPAA-ready plan or first-party API under a signed BAA</strong>."
                     }
                 ]
    },
    {
        "id":  "human-in-the-loop-routing",
        "term":  "Human-in-the-loop routing",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Sending decisions to a person by <strong>confidence, reversibility, cost of a wrong answer</strong> (not volume); reviewer placed pre-action, post-action, or in a sample."
                     }
                 ]
    },
    {
        "id":  "ide",
        "term":  "IDE",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Integrated Development Environment (e.g. VS Code, PyCharm, Xcode)."
                     }
                 ]
    },
    {
        "id":  "injection-point-fairness",
        "term":  "Injection point (fairness)",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Where unequal outcomes enter: <strong>retrieval corpus, prompt framing, chosen examples, downstream routing</strong>."
                     }
                 ]
    },
    {
        "id":  "input-screening",
        "term":  "Input screening",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Check before the model call: model-based classifier for fuzzy intent (jailbreaks), deterministic rule for crisp patterns."
                     }
                 ]
    },
    {
        "id":  "joint-scoping",
        "term":  "Joint scoping",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Working session with Anthropic Applied AI: bring documented requirements/constraints, candidate patterns with tradeoffs, short list of open questions."
                     }
                 ]
    },
    {
        "id":  "judge-model",
        "term":  "Judge model",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "A model scoring another model's output (toxicity, policy compliance). Can be evaded → chained with deterministic checks."
                     }
                 ]
    },
    {
        "id":  "limit-placement",
        "term":  "Limit placement",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Deciding in advance which 1–2 limitations a demo names, framed as intentional scope boundaries."
                     }
                 ]
    },
    {
        "id":  "live-state",
        "term":  "Live state",
        "modules":  [
                        "M1",
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Data that changes during a conversation/process (order status, inventory, price, calendar slot, session). Correct at 10:00, maybe wrong at 10:05 → needs a <strong>direct lookup against the source of truth</strong>, not a snapshot."
                     },
                     {
                         "module":  "M2",
                         "text":  "Data that changes during a conversation/process (order status, inventory, price, slot, session). Needs a <strong>direct lookup</strong> against the source of truth."
                     }
                 ]
    },
    {
        "id":  "mcp-model-context-protocol",
        "term":  "MCP (Model Context Protocol)",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Open standard connecting Claude to external tools/data via a dedicated server. Exposes <strong>tools, prompts, resources</strong> to any MCP-compatible client → one integration reused across applications."
                     }
                 ]
    },
    {
        "id":  "median-latency-p50",
        "term":  "Median latency (p50)",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Middle request's completion time."
                     }
                 ]
    },
    {
        "id":  "monolithic-context",
        "term":  "Monolithic (context)",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Everything loaded up front in one block. Simple, fine for short contained tasks; grows, pushes against the window, dilutes attention; long-lived monolithic deployments degrade."
                     }
                 ]
    },
    {
        "id":  "observability",
        "term":  "Observability",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Ability to see what the system is doing, reconstruct why, and detect when something goes wrong."
                     }
                 ]
    },
    {
        "id":  "outcome-document",
        "term":  "Outcome document",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Six fields: use case + scope boundary, metric before, metric after, auditable control, measurement owner, reuse potential."
                     }
                 ]
    },
    {
        "id":  "output-screening",
        "term":  "Output screening",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Check before the response reaches the user: judge model for qualities, validator for known strings/schema."
                     }
                 ]
    },
    {
        "id":  "p95",
        "term":  "p95",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Latency below which 95% of requests complete. Production design target because SLA breaches come from the slow tail."
                     }
                 ]
    },
    {
        "id":  "parametric-knowledge",
        "term":  "Parametric knowledge",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "What the model learned in training and carries in its weights; answering from memory with no lookup. Opposite: knowledge pulled in at request time."
                     }
                 ]
    },
    {
        "id":  "phi",
        "term":  "PHI",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Individually identifiable health information under HIPAA; requires a BAA with any third party handling it."
                     }
                 ]
    },
    {
        "id":  "progressive-context",
        "term":  "Progressive (context)",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Context/instructions/capabilities loaded in stages as needed. Focused working set, cheaper calls. Seen in skills loading reference files on demand and agents gathering info via tools."
                     }
                 ]
    },
    {
        "id":  "prompt-caching",
        "term":  "Prompt caching",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Store frequently used prompt parts (long system prompt, large document) so they aren't reprocessed every request; computed once, reused."
                     }
                 ]
    },
    {
        "id":  "rag",
        "term":  "RAG",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Corpus chunked/indexed in preprocessing; relevant chunks retrieved into context at query time. For static/slow-moving knowledge; <strong>not</strong> for live transactional state."
                     }
                 ]
    },
    {
        "id":  "rate-limit",
        "term":  "Rate limit",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Server cap on requests per window; exceeding it → typically <strong>HTTP 429</strong>; throttling, transient, resolves with backoff."
                     }
                 ]
    },
    {
        "id":  "reciprocal-rank-fusion-rrf",
        "term":  "Reciprocal rank fusion (RRF)",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "default method to merge dense + sparse ranked lists"
                     }
                 ]
    },
    {
        "id":  "regex",
        "term":  "Regex",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Rule-based text pattern for finding/validating formats (emails, phone numbers, SSNs, card numbers)."
                     }
                 ]
    },
    {
        "id":  "requirement-vs-assumption",
        "term":  "Requirement vs. assumption",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "A requirement traces to something the stakeholder said; an assumption was never stated. <strong>An unsourced assumption is the most dangerous kind</strong> – nobody remembers deciding it."
                     }
                 ]
    },
    {
        "id":  "retrieval",
        "term":  "Retrieval",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Fetching relevant info from an outside source at request time and giving it to the model with the question → grounded answer."
                     }
                 ]
    },
    {
        "id":  "reversal-cost",
        "term":  "Reversal cost",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "What it costs to undo a decision after the system is built around it; the third (most omitted) element of a tradeoff presentation."
                     }
                 ]
    },
    {
        "id":  "rollback-criterion",
        "term":  "Rollback criterion",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "threshold set *before* an eval below which you don't ship"
                     }
                 ]
    },
    {
        "id":  "runbook",
        "term":  "Runbook",
        "modules":  [
                        "M5"
                    ],
        "defs":  [
                     {
                         "module":  "M5",
                         "text":  "known symptom → cause → action paths letting a team resolve recurring issues without the Architect."
                     }
                 ]
    },
    {
        "id":  "scenario-specific-demo",
        "term":  "Scenario-specific demo",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Built on the buyer's workflow, data shapes, constraints (\"what does it do with *my* problem?\") → confidence, not just interest."
                     }
                 ]
    },
    {
        "id":  "schema",
        "term":  "Schema",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Required structure, format and rules of the output (fields, types, allowed values, organization)."
                     }
                 ]
    },
    {
        "id":  "sdk",
        "term":  "SDK",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Language-specific library wrapping the API (formatting, auth, retries, parsing). Anything the API can do, the SDK can, with less boilerplate. ⚠ \"SDK\" may mean the Anthropic SDK <strong>or</strong> the Claude Agent SDK – different things."
                     }
                 ]
    },
    {
        "id":  "seven-primitives",
        "term":  "Seven primitives",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Tools, MCP, Subagents, Hooks, Skills, Agent Teams, Dynamic Workflows"
                     }
                 ]
    },
    {
        "id":  "shadow-testing",
        "term":  "Shadow testing",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "new version runs on a copy of live traffic, outputs logged and scored offline"
                     }
                 ]
    },
    {
        "id":  "shared-configuration",
        "term":  "Shared configuration",
        "modules":  [
                        "M5"
                    ],
        "defs":  [
                     {
                         "module":  "M5",
                         "text":  "single team baseline (project CLAUDE.md, agreed tools, permission posture) instead of drifting individual setups."
                     }
                 ]
    },
    {
        "id":  "shippable",
        "term":  "Shippable",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Production-ready, not just a demo: meets the deployment's accuracy, latency, cost, reliability bar and has passed evals/review gates. Happy-path prototype ≠ system handling the long tail."
                     }
                 ]
    },
    {
        "id":  "skills-distribution",
        "term":  "Skills distribution",
        "modules":  [
                        "M5"
                    ],
        "defs":  [
                     {
                         "module":  "M5",
                         "text":  "four mechanisms with different access/versioning/rollback: org-provisioned Skills, plugins (group/org, install preferences, versioned updates, rollback), Claude Code project Skills (versioned with repo), API Skills (explicit version pinning)."
                     }
                 ]
    },
    {
        "id":  "sla",
        "term":  "SLA",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Names what is measured, what counts as a breach, what happens on breach; thresholds trace to UX expectation, business criticality, or eval acceptance criteria."
                     }
                 ]
    },
    {
        "id":  "spend-posture",
        "term":  "Spend posture",
        "modules":  [
                        "M5"
                    ],
        "defs":  [
                     {
                         "module":  "M5",
                         "text":  "model defaults, model allowlists/restrictions, effort guidance, spend/rate/per-user caps."
                     }
                 ]
    },
    {
        "id":  "sso",
        "term":  "SSO",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Sign in once to a central IdP, access many downstream apps."
                     }
                 ]
    },
    {
        "id":  "structured-fields",
        "term":  "Structured fields",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Discrete data elements in a defined format (customer name, invoice number, date, amount, policy ID)."
                     }
                 ]
    },
    {
        "id":  "terminal",
        "term":  "Terminal",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Text-based command interface (command line / shell)."
                     }
                 ]
    },
    {
        "id":  "timeout",
        "term":  "Timeout",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Request terminated after no response within the configured wait; usually transient (load, network, stressed dependency)."
                     }
                 ]
    },
    {
        "id":  "tool-use",
        "term":  "Tool use",
        "modules":  [
                        "M1",
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Claude calls external functions/APIs/services during a response; the model decides when, with what arguments, and how to use the result. Turns a text generator into a system that reads files, queries DBs, searches, acts."
                     },
                     {
                         "module":  "M2",
                         "text":  "Claude calls external functions/APIs/services during a response; decides when, with which arguments, and how to use the result."
                     }
                 ]
    },
    {
        "id":  "tool-call-authorization",
        "term":  "Tool-call authorization",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Check before any side-effecting action: may this caller do this action in this context? <strong>Deterministic</strong> (allowlist + identity + scope) → provable, auditable."
                     }
                 ]
    },
    {
        "id":  "tradeoff-framing",
        "term":  "Tradeoff framing",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Gains, gives up, reversal cost (+ compliance posture in regulated settings) → make an informed decision possible, not deliver a verdict."
                     }
                 ]
    },
    {
        "id":  "training-time-alignment-vs-inference-time-control",
        "term":  "Training-time alignment vs. inference-time control",
        "modules":  [
                        "M3"
                    ],
        "defs":  [
                     {
                         "module":  "M3",
                         "text":  "Alignment = safe behavior baked into the model for every user; inference-time control = screening and authorization you add at request time for deployment rules. Conflating them leaves deployment rules unenforced."
                     }
                 ]
    },
    {
        "id":  "transient-error",
        "term":  "Transient error",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "Temporary failure expected to resolve on its own; retrying after a short wait will likely succeed."
                     }
                 ]
    },
    {
        "id":  "translation-discovery",
        "term":  "Translation (discovery)",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Converting a preference (\"seamless\", \"fast\") into a testable, bounded constraint."
                     }
                 ]
    },
    {
        "id":  "translation-table",
        "term":  "Translation table",
        "modules":  [
                        "M4"
                    ],
        "defs":  [
                     {
                         "module":  "M4",
                         "text":  "Discovery output: stakeholder statement → implied constraint → required architectural decision → assumption to document."
                     }
                 ]
    },
    {
        "id":  "verification-checklist",
        "term":  "Verification checklist",
        "modules":  [
                        "M5"
                    ],
        "defs":  [
                     {
                         "module":  "M5",
                         "text":  "correctness, security, maintainability, human-understanding checks AI-generated output must pass before production."
                     }
                 ]
    },
    {
        "id":  "workflow-sub-patterns",
        "term":  "Workflow sub-patterns",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "chaining, routing, parallelization, evaluator-optimizer"
                     }
                 ]
    },
    {
        "id":  "workspaces",
        "term":  "Workspaces",
        "modules":  [
                        "M2"
                    ],
        "defs":  [
                     {
                         "module":  "M2",
                         "text":  "per-tenant isolation of API keys, spend and rate limits (max 100 per org)"
                     }
                 ]
    },
    {
        "id":  "wrapper",
        "term":  "Wrapper",
        "modules":  [
                        "M1"
                    ],
        "defs":  [
                     {
                         "module":  "M1",
                         "text":  "Code encapsulating other code/library/API to make it easier to use, add functionality, or translate interfaces."
                     }
                 ]
    }
];
