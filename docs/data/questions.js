// 100 practice questions. answer = index into options (0-3).
window.QUESTIONS = [
    {
        "id":  "M1-01",
        "module":  "M1",
        "topic":  "Four properties",
        "difficulty":  "easy",
        "question":  "Which of the four AI properties explains why risk concentrates around names, dates, citations and statistics?",
        "options":  [
                        "Knowledge",
                        "Steerability",
                        "Working memory",
                        "Next-token prediction"
                    ],
        "answer":  3,
        "explanation":  "Next-token prediction is strong on common patterns but weak on precise specifics; output can look accurate without being accurate.",
        "source":  "M1 / 02 How Claude Behaves"
    },
    {
        "id":  "M1-02",
        "module":  "M1",
        "topic":  "Primitives",
        "difficulty":  "easy",
        "question":  "Which primitive has the one-word job \"Guarantee\" – deterministic code that enforces a rule the model cannot skip?",
        "options":  [
                        "Skills",
                        "Subagents",
                        "Hooks",
                        "MCP"
                    ],
        "answer":  2,
        "explanation":  "Hooks fire on defined events and enforce rules in code. Skills package procedures, subagents isolate work, MCP connects tools across clients.",
        "source":  "M1 / 03 Platform Map and Primitives"
    },
    {
        "id":  "M1-03",
        "module":  "M1",
        "topic":  "Platform layers",
        "difficulty":  "easy",
        "question":  "Which of these is a delivery route rather than an entry point or build-time interface?",
        "options":  [
                        "Claude Code",
                        "AWS Bedrock",
                        "Agent SDK",
                        "MCP"
                    ],
        "answer":  1,
        "explanation":  "Delivery routes describe where API traffic terminates (Anthropic, Bedrock, Vertex AI, Foundry). Claude Code is an entry point; Agent SDK and MCP are build-time interfaces.",
        "source":  "M1 / 03 Platform Map and Primitives"
    },
    {
        "id":  "M1-04",
        "module":  "M1",
        "topic":  "Model selection",
        "difficulty":  "easy",
        "question":  "According to the course, which model tier should be the default starting point?",
        "options":  [
                        "Sonnet, moving up or down only on eval evidence",
                        "Haiku, then step up if quality is too low",
                        "Opus, then step down if cost is too high",
                        "Whichever tier the partner used last"
                    ],
        "answer":  0,
        "explanation":  "Start with Sonnet. Move to Opus only when an eval shows Sonnet misses the quality bar; move to Haiku only when an eval confirms the trade-off is acceptable.",
        "source":  "M1 / 08 Model and Context Strategy"
    },
    {
        "id":  "M1-05",
        "module":  "M1",
        "topic":  "Retrieval principle",
        "difficulty":  "easy",
        "question":  "Complete the retrieval principle: retrieval is for ___, tool use is for ___.",
        "options":  [
                        "live state / stable knowledge",
                        "public data / private data",
                        "long documents / short documents",
                        "stable knowledge / live state"
                    ],
        "answer":  3,
        "explanation":  "Retrieval suits knowledge that is true yesterday and tomorrow. Live state (order status, inventory) is owned by a system and needs a direct tool call.",
        "source":  "M1 / 06 Reference Architectures"
    },
    {
        "id":  "M1-06",
        "module":  "M1",
        "topic":  "Context window errors",
        "difficulty":  "medium",
        "question":  "A prompt fits within the context window, but the response is cut off because generation reached the window's ceiling. What does the API report?",
        "options":  [
                        "400 invalid_request_error (prompt is too long)",
                        "413 request_too_large",
                        "stop reason model_context_window_exceeded with truncated output",
                        "529 overloaded"
                    ],
        "answer":  2,
        "explanation":  "400 and 413 reject oversized requests before generation. When the prompt fits but generation hits the ceiling, the model stops early with model_context_window_exceeded.",
        "source":  "M1 / 02 How Claude Behaves"
    },
    {
        "id":  "M1-07",
        "module":  "M1",
        "topic":  "Four properties",
        "difficulty":  "medium",
        "question":  "A demo ran cleanly five times in a row, so the architect shipped a financial reconciliation pipeline with no output checks. In week 2 the same statement was categorized differently. Which design consequence was ignored?",
        "options":  [
                        "Context as a finite resource",
                        "Non-determinism – a demo is not evidence of determinism",
                        "Knowledge boundaries on rare topics",
                        "Prompt caching invalidation"
                    ],
        "answer":  1,
        "explanation":  "Same input can produce different outputs across runs. You can't certify behavior you only observed a few times – this is why evaluation frameworks exist.",
        "source":  "M1 / 02 How Claude Behaves"
    },
    {
        "id":  "M1-08",
        "module":  "M1",
        "topic":  "Decomposition",
        "difficulty":  "medium",
        "question":  "In a claims triage assistant, who should own the step \"decide claim priority\" when the partner already defines priority rules?",
        "options":  [
                        "The existing rule engine, which Claude calls",
                        "A human adjuster for every claim",
                        "Claude, using a detailed priority prompt",
                        "A subagent dedicated to prioritization"
                    ],
        "answer":  0,
        "explanation":  "It looks like language work but is a deterministic rule the partner already owns. Claude calls the rule engine instead of re-implementing it probabilistically.",
        "source":  "M1 / 04 Decomposition"
    },
    {
        "id":  "M1-09",
        "module":  "M1",
        "topic":  "Decomposition",
        "difficulty":  "medium",
        "question":  "A £5,000 senior-adjuster routing rule was moved from SQL into a prompt; 41 of 14,000 claims were misrouted. Which of these was NOT a cause named by the course?",
        "options":  [
                        "A rule that must always be right was given to a probabilistic system",
                        "No test cases existed for the routing behavior",
                        "Failures were caught by audit, not by monitoring",
                        "The context window was too small for the claim documents"
                    ],
        "answer":  3,
        "explanation":  "The misroutes came from amounts buried in prose being read as loose estimates. Context size played no part; the other three are the course's root causes.",
        "source":  "M1 / 04 Decomposition"
    },
    {
        "id":  "M1-10",
        "module":  "M1",
        "topic":  "Delegation",
        "difficulty":  "easy",
        "question":  "Which three criteria does the Delegation lens use to justify assigning work to Claude, a system or a human?",
        "options":  [
                        "Latency, cost, throughput",
                        "Accuracy, recall, precision",
                        "Reversibility, stakes, accountability",
                        "Volume, variety, velocity"
                    ],
        "answer":  2,
        "explanation":  "Can a wrong call be undone? What does it cost? Who must answer for it? These justify each entry in the delegation map.",
        "source":  "M1 / 04 Decomposition"
    },
    {
        "id":  "M1-11",
        "module":  "M1",
        "topic":  "Pattern selection",
        "difficulty":  "medium",
        "question":  "When is the agent pattern the right choice?",
        "options":  [
                        "Whenever the task feels open-ended and flexibility is valued",
                        "When the path can't be enumerated in advance and inconsistent output is recoverable",
                        "When the output must be fully auditable step by step",
                        "When latency must be as low as possible"
                    ],
        "answer":  1,
        "explanation":  "Agents fit only when steps can't be written in advance AND unexpected output is acceptable and recoverable. Choosing an agent when unsure is not a safe default.",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-12",
        "module":  "M1",
        "topic":  "Workflow sub-patterns",
        "difficulty":  "easy",
        "question":  "Support tickets go to an account-data index if billing, product docs if technical, and a human queue if escalated. Which workflow sub-pattern is this?",
        "options":  [
                        "Routing",
                        "Parallelization",
                        "Evaluator-optimizer",
                        "Chaining"
                    ],
        "answer":  0,
        "explanation":  "A classifier picks the downstream path because inputs vary in kind and need different handling – that is routing.",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-13",
        "module":  "M1",
        "topic":  "Workflow sub-patterns",
        "difficulty":  "medium",
        "question":  "Quality is verifiable (code must pass tests, extraction must match a strict schema) but one attempt isn't reliable enough. Which sub-pattern fits?",
        "options":  [
                        "Parallelization",
                        "Routing",
                        "Chaining",
                        "Evaluator-optimizer"
                    ],
        "answer":  3,
        "explanation":  "One call drafts, another evaluates and requests revisions until the criterion is met or a retry limit is hit.",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-14",
        "module":  "M1",
        "topic":  "Pattern selection",
        "difficulty":  "hard",
        "question":  "A team picked an agent \"so as not to constrain it too early\". Mining traces later showed every run followed one of four shapes. What should they have built?",
        "options":  [
                        "A multi-agent system with four subagents",
                        "The same agent with a stricter system prompt",
                        "A router and four chains",
                        "An agent with extended thinking enabled"
                    ],
        "answer":  2,
        "explanation":  "If you can write the steps in code, use a workflow. A router plus four chains gives logging, testability and auditable steps the agent lacked.",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-15",
        "module":  "M1",
        "topic":  "Pattern selection",
        "difficulty":  "hard",
        "question":  "In the 90-day agent retrospective, compliance couldn't say which model version approved a disbursement because it had rolled forward unvalidated. Why does the course single this failure out?",
        "options":  [
                        "It only happens with agents, so it proves agents were wrong",
                        "It's a model-governance gap that would hurt any pattern, not just agents",
                        "It shows extended thinking should have been disabled",
                        "It shows the eval set was too small"
                    ],
        "answer":  1,
        "explanation":  "An unpinned model with no re-validation gate is a governance problem independent of the pattern. Only the other failure (no auditable step) is about the agent itself.",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-16",
        "module":  "M1",
        "topic":  "Multi-agent",
        "difficulty":  "medium",
        "question":  "A fan-out review of a 50-section contract reports \"48 sections reviewed, 3 flagged\". Two sections silently failed. Which control would have caught it?",
        "options":  [
                        "A coverage check: results returned must equal units dispatched",
                        "A stronger orchestrator model",
                        "Running subagents sequentially",
                        "Adding extended thinking to each subagent"
                    ],
        "answer":  0,
        "explanation":  "Completeness was assumed, not verified. Reconciling returned results against dispatched units flags the gap before anyone reads the summary.",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-17",
        "module":  "M1",
        "topic":  "Multi-agent",
        "difficulty":  "medium",
        "question":  "In orchestrator–subagent systems, which failure is usually NOT recoverable, and what is the design response?",
        "options":  [
                        "Subagent failure – make the orchestrator idempotent",
                        "Trace fragmentation – rerun the whole job",
                        "Subagent conflict – remove the conflicting subagent",
                        "Orchestrator failure – protect its state and checkpoint progress"
                    ],
        "answer":  3,
        "explanation":  "Subagent failures can be retried or flagged. Orchestrator failure strands the run, so its state must be protected and checkpointed so runs resume rather than restart.",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-18",
        "module":  "M1",
        "topic":  "Fine-tuning",
        "difficulty":  "hard",
        "question":  "What is the course's recommended sequence before considering fine-tuning?",
        "options":  [
                        "Fine-tune → optimize prompt → add tools → stronger pattern",
                        "Add tools → fine-tune → optimize prompt → stronger pattern",
                        "Optimize prompt → add tools/retrieval → stronger pattern → fine-tuning",
                        "Stronger pattern → optimize prompt → fine-tune → add tools"
                    ],
        "answer":  2,
        "explanation":  "Most reliability problems are prompt problems. Fine-tuning comes last because it locks you to a fixed model version (and isn't broadly available for Claude).",
        "source":  "M1 / 05 Pattern Selection"
    },
    {
        "id":  "M1-19",
        "module":  "M1",
        "topic":  "RAG chunking",
        "difficulty":  "easy",
        "question":  "Which chunking approach fits section-numbered contracts and policy manuals?",
        "options":  [
                        "Fixed-size chunking",
                        "Hierarchical chunking",
                        "Semantic chunking",
                        "No chunking"
                    ],
        "answer":  1,
        "explanation":  "Hierarchical chunking preserves document structure so a clause or procedure stays intact; fixed-size would cut across sections.",
        "source":  "M1 / 07 RAG Pipeline Design"
    },
    {
        "id":  "M1-20",
        "module":  "M1",
        "topic":  "RAG indexing",
        "difficulty":  "medium",
        "question":  "Users search both by paraphrased concepts and by exact part numbers and statute citations. Which index design fits?",
        "options":  [
                        "Hybrid dense + sparse, merged with reciprocal rank fusion",
                        "Sparse BM25 only",
                        "Dense embeddings only",
                        "A larger embedding model"
                    ],
        "answer":  0,
        "explanation":  "Mixed query patterns are the common production case. Sparse catches exact identifiers, dense catches meaning; RRF is the low-tuning default for merging them.",
        "source":  "M1 / 07 RAG Pipeline Design"
    },
    {
        "id":  "M1-21",
        "module":  "M1",
        "topic":  "Reference architectures",
        "difficulty":  "medium",
        "question":  "A retailer's assistant answered \"Your order shipped on the 12th\" from a retrieved chunk, but the parcel had been returned to the depot. What is the correct fix?",
        "options":  [
                        "Shorten the index refresh interval",
                        "Raise the similarity threshold",
                        "Use a better embedding model",
                        "Call the order-status API as a tool"
                    ],
        "answer":  3,
        "explanation":  "This is a data-architecture category error: live state was indexed as text. Similarity is not truth; the system that owns the state must be queried directly.",
        "source":  "M1 / 06 Reference Architectures"
    },
    {
        "id":  "M1-22",
        "module":  "M1",
        "topic":  "Reference architectures",
        "difficulty":  "hard",
        "question":  "Reviewing a customer-service routing diagram, which component is correctly applied?",
        "options":  [
                        "Retrieval over an \"Order Status Index\"",
                        "Agent loop with refund/cancel tools and no gate",
                        "Retrieval over a product manual corpus",
                        "No escalation path to a human agent"
                    ],
        "answer":  2,
        "explanation":  "A product manual is stable knowledge – the right use of RAG. The others are live state via retrieval, an unguarded high-consequence tool loop, and a missing escalation path.",
        "source":  "M1 / 06 Reference Architectures"
    },
    {
        "id":  "M1-23",
        "module":  "M1",
        "topic":  "Reference architectures",
        "difficulty":  "medium",
        "question":  "When should you combine two reference architectures in one design?",
        "options":  [
                        "Whenever you're unsure which architecture fits",
                        "When the two parts of the problem break in different ways worth managing separately",
                        "Always – composed systems are more robust",
                        "Only when the partner asks for it"
                    ],
        "answer":  1,
        "explanation":  "Composition roughly doubles surface area. Reaching for a second pattern because the problem isn't defined yet is a deferred design decision; when in doubt, pick one.",
        "source":  "M1 / 06 Reference Architectures"
    },
    {
        "id":  "M1-24",
        "module":  "M1",
        "topic":  "Context strategy",
        "difficulty":  "medium",
        "question":  "Which context strategy does the course call the right default for most production workloads?",
        "options":  [
                        "Progressive – carry forward only what the next step needs",
                        "Monolithic – load everything up front",
                        "Compaction only",
                        "Use the full context window every call"
                    ],
        "answer":  0,
        "explanation":  "Monolithic context silently grows (a 4,000-token prompt can carry 80,000 tokens by turn 30). Progressive context stays focused and cheaper.",
        "source":  "M1 / 08 Model and Context Strategy"
    },
    {
        "id":  "M1-25",
        "module":  "M1",
        "topic":  "Context strategy",
        "difficulty":  "hard",
        "question":  "What is a known weakness of compaction (periodically summarizing accumulated context)?",
        "options":  [
                        "It makes prompt caching impossible",
                        "It can only be used with Opus",
                        "It increases the context window size",
                        "Summaries can drop load-bearing detail, and fidelity is hard to measure"
                    ],
        "answer":  3,
        "explanation":  "Summaries may lose IDs, numbers and prior decisions; compaction is largely one-way, costs another model call, and measuring its fidelity is an unsolved eval problem.",
        "source":  "M1 / 08 Model and Context Strategy"
    },
    {
        "id":  "M1-26",
        "module":  "M1",
        "topic":  "Model swap evals",
        "difficulty":  "hard",
        "question":  "Sonnet→Haiku eval on 250 docs: Sonnet 0.94, Haiku 0.86 average, but two document types scored 0.71 and 0.74. The pre-set rollback rule was \"any type below 0.85\". Best outcome?",
        "options":  [
                        "Migrate fully – the average is acceptable",
                        "Reject any change and stay on Sonnet for everything",
                        "Route the two weak types to Sonnet, the rest to Haiku",
                        "Lower the threshold to 0.70 and migrate"
                    ],
        "answer":  2,
        "explanation":  "The full migration fails the pre-set criterion, but per-type evals reveal a partial migration that saves cost without the regression. Never move the threshold after seeing the data.",
        "source":  "M1 / 08 Model and Context Strategy"
    },
    {
        "id":  "M1-27",
        "module":  "M1",
        "topic":  "Extended thinking",
        "difficulty":  "medium",
        "question":  "How are extended-thinking tokens billed, and when should you enable it?",
        "options":  [
                        "Free; enable it by default",
                        "As output tokens; enable only for a measured accuracy gap",
                        "As input tokens; enable on every classifier",
                        "As cache writes; enable for long prompts"
                    ],
        "answer":  1,
        "explanation":  "Thinking tokens are output tokens and add latency. Run evals without it first, fix the prompt, and enable it only when evals show a gap – never because \"it can't hurt\".",
        "source":  "M1 / 08 Model and Context Strategy"
    },
    {
        "id":  "M1-28",
        "module":  "M1",
        "topic":  "Model selection",
        "difficulty":  "hard",
        "question":  "After an \"Opus everywhere\" 7× cost overrun, per-step evals were built retroactively. Which allocation did the evidence support?",
        "options":  [
                        "Haiku for routing classifier, Sonnet for summarization, Opus for final composition",
                        "Opus everywhere, but with extended thinking off",
                        "Haiku everywhere with a Sonnet fallback",
                        "Sonnet everywhere"
                    ],
        "answer":  0,
        "explanation":  "Each step got the cheapest tier its eval justified; Opus stayed only where it earned its place. Result: −71% cost, latency 940 ms, CSAT unchanged.",
        "source":  "M1 / 08 Model and Context Strategy"
    },
    {
        "id":  "M1-29",
        "module":  "M1",
        "topic":  "Prompt caching",
        "difficulty":  "medium",
        "question":  "A team's prompt cache never hits. The per-request document sits at the top of the prompt, before a large fixed instruction block. What's the fix?",
        "options":  [
                        "Increase the cache TTL",
                        "Add more cache breakpoints inside the document",
                        "Disable caching and use a bigger model",
                        "Put fixed content first and dynamic content last"
                    ],
        "answer":  3,
        "explanation":  "Caching matches on a stable prefix. If the prefix changes every request, nothing is reused. Static before dynamic, always.",
        "source":  "M1 / 09 Prompting as Architecture"
    },
    {
        "id":  "M1-30",
        "module":  "M1",
        "topic":  "Prompting techniques",
        "difficulty":  "medium",
        "question":  "You need to extract date, vendor and amount from receipts with widely varying layouts. Which technique fits best?",
        "options":  [
                        "Zero-shot",
                        "Chain-of-thought",
                        "Few-shot",
                        "Extended thinking"
                    ],
        "answer":  2,
        "explanation":  "Few-shot fits when the format is easier to show than describe. Chain-of-thought is for multi-step reasoning paths, not extraction.",
        "source":  "M1 / 09 Prompting as Architecture"
    },
    {
        "id":  "M1-31",
        "module":  "M1",
        "topic":  "Prompt assets",
        "difficulty":  "hard",
        "question":  "A support-reply template must never promise a refund or timeline the agent hasn't approved. Which enforcement does the course recommend?",
        "options":  [
                        "A bold \"NEVER promise refunds\" sentence in the role text",
                        "Building it into the output contract as a structural constraint",
                        "Few-shot examples that avoid promises",
                        "Enabling extended thinking so the model reflects first"
                    ],
        "answer":  1,
        "explanation":  "A stated rule can be drifted past; a format constraint can't be quietly ignored. Package the procedure as a versioned Skill so it can be governed and rolled back.",
        "source":  "M1 / 09 Prompting as Architecture"
    },
    {
        "id":  "M1-32",
        "module":  "M1",
        "topic":  "Build-time interfaces",
        "difficulty":  "medium",
        "question":  "When does MCP earn its place over plain API tool use?",
        "options":  [
                        "When the same tools must be reachable from two or more Claude clients",
                        "Always – it's the standard integration layer",
                        "When only one product uses the tools",
                        "When you need lower latency per call"
                    ],
        "answer":  0,
        "explanation":  "MCP is a sharing convention across products: build once, connect everywhere. With a single client it adds overhead without payback.",
        "source":  "M1 / 10 Entry Points and Governance"
    },
    {
        "id":  "M1-33",
        "module":  "M1",
        "topic":  "Entry points",
        "difficulty":  "hard",
        "question":  "A law firm's general counsel requires all AI use on privileged documents to run behind the firm's own audit infrastructure. Which choice and reason are correct?",
        "options":  [
                        "Claude Enterprise – it has audit logs",
                        "AWS Bedrock – privilege is a residency issue",
                        "Claude.ai Team – contractual no-training on content",
                        "Direct API/SDK behind the firm's app and gateway – the firm must own the audit trail"
                    ],
        "answer":  3,
        "explanation":  "Enterprise audit logs live in Anthropic's infrastructure, and privilege isn't about geography. The firm-approved gateway lets the firm own the trail end to end.",
        "source":  "M1 / 10 Entry Points and Governance"
    },
    {
        "id":  "M2-01",
        "module":  "M2",
        "topic":  "Evals",
        "difficulty":  "easy",
        "question":  "When should the eval suite be written?",
        "options":  [
                        "After the first production release",
                        "Only when a regression is reported",
                        "Before the first line of production code",
                        "During the final QA week"
                    ],
        "answer":  2,
        "explanation":  "Writing evals first forces a measurable definition of success, exposes assumptions early, and gives a gate for every later change.",
        "source":  "M2 / 01 Evals as Acceptance Criteria"
    },
    {
        "id":  "M2-02",
        "module":  "M2",
        "topic":  "Evals",
        "difficulty":  "easy",
        "question":  "On the grading ladder, which method should you use first wherever possible?",
        "options":  [
                        "Human review",
                        "Code-based grading",
                        "LLM-as-judge",
                        "A/B testing"
                    ],
        "answer":  1,
        "explanation":  "Code-based grading is deterministic, near-free and never drifts. Use an LLM judge when interpretation is needed and humans as the last resort.",
        "source":  "M2 / 01 Evals as Acceptance Criteria"
    },
    {
        "id":  "M2-03",
        "module":  "M2",
        "topic":  "Evals",
        "difficulty":  "easy",
        "question":  "Which of these checks needs a model-based eval rather than a code-based one?",
        "options":  [
                        "Reply uses a brand-appropriate professional tone",
                        "Response is shorter than 500 tokens",
                        "Extracted claim number matches the source",
                        "Output is valid JSON matching the schema"
                    ],
        "answer":  0,
        "explanation":  "Code-based = structural check or comparison against a known value. Tone requires a judgment call, so it needs a model-based judge.",
        "source":  "M2 / 01 Evals as Acceptance Criteria"
    },
    {
        "id":  "M2-04",
        "module":  "M2",
        "topic":  "Evals",
        "difficulty":  "hard",
        "question":  "An insurer requires that one claimant's data never leaks into another claimant's summary. Which eval type should verify this?",
        "options":  [
                        "Model-based judge – the stakes are too high for code",
                        "A/B test against the previous prompt",
                        "Human review of every summary",
                        "Code-based – scan each summary for identifiers from other claims"
                    ],
        "answer":  3,
        "explanation":  "High stakes don't make a check interpretive. Searching for other claimants' identifiers is deterministic, so code-based is cheaper and more reliable.",
        "source":  "M2 / 01 Evals as Acceptance Criteria"
    },
    {
        "id":  "M2-05",
        "module":  "M2",
        "topic":  "LLM judge",
        "difficulty":  "medium",
        "question":  "Which practice is NOT recommended for making an LLM-as-judge rigorous?",
        "options":  [
                        "Detailed rubrics with constrained verdict labels",
                        "Calibrating against human-labeled examples",
                        "Using the same model that's being evaluated as the judge",
                        "Forcing reasoning alongside the score"
                    ],
        "answer":  2,
        "explanation":  "Grade with a different model to avoid self-preference. An uncalibrated judge is worse than none because it looks trustworthy.",
        "source":  "M2 / 01 Evals as Acceptance Criteria"
    },
    {
        "id":  "M2-06",
        "module":  "M2",
        "topic":  "Evals",
        "difficulty":  "medium",
        "question":  "Where should an eval's pass threshold (e.g. 99.5% in-schema) come from?",
        "options":  [
                        "Whatever the first prototype achieved",
                        "The business requirement",
                        "Industry benchmarks for the model",
                        "The average of three test runs"
                    ],
        "answer":  1,
        "explanation":  "Thresholds derive from the business requirement, not from what the prototype happens to score.",
        "source":  "M2 / 01 Evals as Acceptance Criteria"
    },
    {
        "id":  "M2-07",
        "module":  "M2",
        "topic":  "Evals",
        "difficulty":  "medium",
        "question":  "A contract assistant was tested on 10 known contracts, shipped, and regressed on non-standard obligation structures. Which two misconfigurations does the course name?",
        "options":  [
                        "The eval set was not representative and not current",
                        "The model was too small and too slow",
                        "Too many edge cases and too few judges",
                        "Caching was on and the TTL was too short"
                    ],
        "answer":  0,
        "explanation":  "The dataset came from convenient inputs and wasn't updated when the prompt changed. Manual spot-checks are not an eval substitute.",
        "source":  "M2 / 01 Evals as Acceptance Criteria"
    },
    {
        "id":  "M2-08",
        "module":  "M2",
        "topic":  "Latency",
        "difficulty":  "easy",
        "question":  "Which latency figure is the production design target?",
        "options":  [
                        "Mean",
                        "Median (p50)",
                        "Fastest single request",
                        "p95"
                    ],
        "answer":  3,
        "explanation":  "SLA breaches come from the slow tail, and p95 under concurrent load differs from a single-request median.",
        "source":  "M2 / 02 POC to Production"
    },
    {
        "id":  "M2-09",
        "module":  "M2",
        "topic":  "Cost modeling",
        "difficulty":  "medium",
        "question":  "Why can average-based cost models underestimate production spend by 2–3×?",
        "options":  [
                        "Caching is always disabled in production",
                        "Output tokens are free in demos",
                        "Token distributions are skewed – a tail of long requests consumes a disproportionate share",
                        "Rate limits add hidden fees"
                    ],
        "answer":  2,
        "explanation":  "In one case long documents in the tail consumed 80% of token spend. Model the distribution, not the average.",
        "source":  "M2 / 02 POC to Production"
    },
    {
        "id":  "M2-10",
        "module":  "M2",
        "topic":  "Reliability",
        "difficulty":  "hard",
        "question":  "Which placement of reliability controls does the course recommend?",
        "options":  [
                        "Retries at the service boundary, circuit breakers near the API call, fallbacks in the UI",
                        "Retries near the API call, circuit breakers at the service boundary, fallback chains in the orchestration layer",
                        "All three inside the orchestration layer",
                        "Fallbacks near the API call, retries in the orchestration layer, circuit breakers in the UI"
                    ],
        "answer":  1,
        "explanation":  "Each control protects a different part of the system; placing it at the wrong layer protects the wrong thing.",
        "source":  "M2 / 02 POC to Production"
    },
    {
        "id":  "M2-11",
        "module":  "M2",
        "topic":  "Reliability",
        "difficulty":  "medium",
        "question":  "What does a circuit breaker do?",
        "options":  [
                        "Trips above an error-rate threshold so requests fail fast instead of waiting for timeouts",
                        "Routes to a cheaper model when quality drops",
                        "Retries failed calls with doubling waits",
                        "Caches responses for repeated requests"
                    ],
        "answer":  0,
        "explanation":  "It stops one degraded dependency from consuming the caller's capacity. Exponential backoff is the retry strategy; fallback chains reroute.",
        "source":  "M2 / 02 POC to Production"
    },
    {
        "id":  "M2-12",
        "module":  "M2",
        "topic":  "Cost modeling",
        "difficulty":  "hard",
        "question":  "A support agent handles 50,000 requests/month with a stable 5,000-token system prompt, ~300 input and 400 output tokens. The ceiling is $800/month. Which lever does the most work?",
        "options":  [
                        "Switching to Opus for better first-pass quality",
                        "Removing the system prompt",
                        "Raising max_tokens",
                        "Turning on prompt caching"
                    ],
        "answer":  3,
        "explanation":  "The stable 5,000-token prefix is read on every call and dominates input cost; caching it is the biggest saving. Opus and higher max_tokens both raise cost.",
        "source":  "M2 / 02 POC to Production"
    },
    {
        "id":  "M2-13",
        "module":  "M2",
        "topic":  "Failure modes",
        "difficulty":  "medium",
        "question":  "In an agent architecture, what typically breaks first in production, and what mitigates it?",
        "options":  [
                        "Retrieval drift – reindex nightly",
                        "Schema errors – add regex validation",
                        "Unbounded tool use and growing context – turn budgets, max tool calls, stopping criteria",
                        "Cold starts – keep the model warm"
                    ],
        "answer":  2,
        "explanation":  "Cost and latency stay invisible until one request blows the ceiling. Bound the agent and eval its stopping behavior, not just output quality.",
        "source":  "M2 / 02 POC to Production"
    },
    {
        "id":  "M2-14",
        "module":  "M2",
        "topic":  "Caching",
        "difficulty":  "easy",
        "question":  "What is the default prompt-cache TTL mentioned in the course?",
        "options":  [
                        "30 seconds",
                        "5 minutes",
                        "1 hour",
                        "24 hours"
                    ],
        "answer":  1,
        "explanation":  "Workloads whose request intervals exceed 5 minutes won't see consistent savings. Cache writes also cost more than normal input.",
        "source":  "M2 / 03 Use-Case Sizing and Feasibility"
    },
    {
        "id":  "M2-15",
        "module":  "M2",
        "topic":  "Cost modeling",
        "difficulty":  "medium",
        "question":  "A regulated workload with a relaxed SLA could use the Batch API for its discount. What must you check first?",
        "options":  [
                        "That batch processing is covered by the BAA/compliance configuration",
                        "That the batch has fewer than 100 requests",
                        "That extended thinking is enabled",
                        "That responses are streamed"
                    ],
        "answer":  0,
        "explanation":  "The Batch API offers e.g. a 50% discount for async work, but PHI may only go through it if the compliance configuration covers batch processing.",
        "source":  "M2 / 03 Use-Case Sizing and Feasibility"
    },
    {
        "id":  "M2-16",
        "module":  "M2",
        "topic":  "Feasibility",
        "difficulty":  "medium",
        "question":  "A delay predictor extracts reasons and new ETAs from carrier emails and writes them to the order-management system (5,000/day, <10 s). What's the verdict?",
        "options":  [
                        "Feasible as scoped",
                        "Feasible with constraints – latency is the binding issue",
                        "Not feasible – volume is too high",
                        "Feasible with constraints – extraction accuracy on a transactional write"
                    ],
        "answer":  3,
        "explanation":  "Writing to a system of record makes extraction accuracy load-bearing: code-based evals on extracted values plus a human gate on low-confidence extractions.",
        "source":  "M2 / 03 Use-Case Sizing and Feasibility"
    },
    {
        "id":  "M2-17",
        "module":  "M2",
        "topic":  "Feasibility",
        "difficulty":  "hard",
        "question":  "A partner wants real-time trading recommendations from current market conditions in under 2 seconds. What's the right call?",
        "options":  [
                        "Feasible as scoped with Opus",
                        "Feasible with constraints – add a human gate",
                        "Not feasible as described – live-state knowledge gap; validate the live-feed round trip first",
                        "Feasible if extended thinking is enabled"
                    ],
        "answer":  2,
        "explanation":  "Claude has a knowledge cutoff; real-time data needs a tool call to a live feed, and whether that fits 2 s must be validated before any verdict. A human gate doesn't fix data access.",
        "source":  "M2 / 03 Use-Case Sizing and Feasibility"
    },
    {
        "id":  "M2-18",
        "module":  "M2",
        "topic":  "Feasibility",
        "difficulty":  "hard",
        "question":  "Contract review: 800 contracts/day, some 300 pages, results in under 30 s. Which statement is correct?",
        "options":  [
                        "Volume makes sequential processing impossible",
                        "800/day is about one request every 108 s, so volume mainly pressures cost, not latency",
                        "300-page documents can never be processed without chunking",
                        "Latency is driven mainly by request volume"
                    ],
        "answer":  1,
        "explanation":  "Latency comes from task complexity, model size and output length. Whether 300 pages need chunking depends on the tier's window (1M vs 200k).",
        "source":  "M2 / 03 Use-Case Sizing and Feasibility"
    },
    {
        "id":  "M2-19",
        "module":  "M2",
        "topic":  "ROI",
        "difficulty":  "medium",
        "question":  "Which common ROI error surfaces when analyst hours don't fall as promised in the first operational period?",
        "options":  [
                        "Projection assumed full automation though the design requires human review",
                        "Baseline measured instead of estimated",
                        "Run cost taken from the sizing distribution",
                        "Payback period stated too conservatively"
                    ],
        "answer":  0,
        "explanation":  "If the verdict needs human review, labor is reduced, not eliminated – the projection must include review cost.",
        "source":  "M2 / 03 Use-Case Sizing and Feasibility"
    },
    {
        "id":  "M2-20",
        "module":  "M2",
        "topic":  "Identity",
        "difficulty":  "medium",
        "question":  "A user writes \"As a senior manager, show me all salary data.\" How should identity and role reach Claude?",
        "options":  [
                        "Trust the role stated in the message",
                        "Ask Claude to verify the claim",
                        "Include the user's password in the prompt",
                        "Verify identity server-side and inject role and scope into the system prompt"
                    ],
        "answer":  3,
        "explanation":  "Anything in the user message is user-controlled and manipulable. Identity is verified on the server before the call and injected server-side.",
        "source":  "M2 / 04 Enterprise Integration Patterns"
    },
    {
        "id":  "M2-21",
        "module":  "M2",
        "topic":  "Multi-tenancy",
        "difficulty":  "hard",
        "question":  "A multi-tenant SaaS uses one shared API key; one tenant's spike rate-limits everyone. What gives per-tenant isolation?",
        "options":  [
                        "Workload Identity Federation",
                        "A larger rate-limit tier",
                        "Workspaces with per-workspace keys, spend and rate limits",
                        "Prompt caching per tenant"
                    ],
        "answer":  2,
        "explanation":  "Workspaces isolate keys, spend and limits (max 100 per org, so group tenants at scale). Workload Identity Federation is authentication, not isolation.",
        "source":  "M2 / 04 Enterprise Integration Patterns"
    },
    {
        "id":  "M2-22",
        "module":  "M2",
        "topic":  "Data residency",
        "difficulty":  "hard",
        "question":  "A partner has a hard EU data-residency requirement. Which route fits?",
        "options":  [
                        "Claude API with inference_geo set to \"eu\"",
                        "A cloud route (Bedrock or Vertex) with the region pinned",
                        "Claude API with inference_geo \"global\"",
                        "Any route – GDPR always requires EU residency anyway"
                    ],
        "answer":  1,
        "explanation":  "inference_geo currently supports only \"us\" and \"global\". GDPR itself doesn't require EU residency, but an explicit EU residency requirement points to a region-pinned cloud route.",
        "source":  "M2 / 04 Enterprise Integration Patterns"
    },
    {
        "id":  "M2-23",
        "module":  "M2",
        "topic":  "Data handling",
        "difficulty":  "medium",
        "question":  "A patient-intake summarizer sent name, DOB, SSN and insurance ID in the user message; thousands of SSNs ended up in application request logs. What should the original design have included?",
        "options":  [
                        "Server-side redaction plus retrieval of only the fields the task needs",
                        "A larger context window",
                        "A stronger system prompt telling Claude to ignore SSNs",
                        "Turning off Anthropic's data retention"
                    ],
        "answer":  0,
        "explanation":  "The context window is not a data-governance boundary. Design around what's necessary to pass, not what's convenient.",
        "source":  "M2 / 04 Enterprise Integration Patterns"
    },
    {
        "id":  "M2-24",
        "module":  "M2",
        "topic":  "A/B testing",
        "difficulty":  "medium",
        "question":  "A new prompt beat the old one 68% vs 62% over 50 sessions each, shipped, and fell to 61%. What went wrong?",
        "options":  [
                        "The model version changed",
                        "Shadow testing should never be used",
                        "The test ran too long",
                        "Sample far too small, input distribution not controlled, primary metric not pre-specified"
                    ],
        "answer":  3,
        "explanation":  "A 6-point difference on a high-variance metric needs hundreds per group. Underpowered tests plus post-hoc metric choice give confirmation, not evidence.",
        "source":  "M2 / 05 AB Testing and Observability"
    },
    {
        "id":  "M2-25",
        "module":  "M2",
        "topic":  "Shadow testing",
        "difficulty":  "medium",
        "question":  "When is shadow testing preferable to a live A/B test, and what does it cost you?",
        "options":  [
                        "When traffic is high – it costs more tokens",
                        "When the change is cosmetic – it's slower",
                        "When one bad output is too risky or traffic is low – you lose real downstream user signals",
                        "Never in regulated environments"
                    ],
        "answer":  2,
        "explanation":  "Shadow tests score the new version offline on copied traffic. In regulated deployments they're often the only acceptable option.",
        "source":  "M2 / 05 AB Testing and Observability"
    },
    {
        "id":  "M2-26",
        "module":  "M2",
        "topic":  "Failure taxonomy",
        "difficulty":  "medium",
        "question":  "Outputs contain confident content not grounded in the source. What fixes this failure class?",
        "options":  [
                        "Stronger, more emphatic instructions",
                        "Grounding: retrieval, tools, or verification",
                        "A higher temperature",
                        "A larger max_tokens value"
                    ],
        "answer":  1,
        "explanation":  "That's hallucination. Classify before fixing: prompt failures need prompt fixes, but hallucination needs grounding.",
        "source":  "M2 / 05 AB Testing and Observability"
    },
    {
        "id":  "M3-01",
        "module":  "M3",
        "topic":  "Constitution",
        "difficulty":  "easy",
        "question":  "What is the priority order in Claude's constitution when goals conflict?",
        "options":  [
                        "Broadly safe → ethical → compliant with guidelines → genuinely helpful",
                        "Helpful → ethical → safe → compliant",
                        "Compliant → safe → helpful → ethical",
                        "Ethical → helpful → safe → compliant"
                    ],
        "answer":  0,
        "explanation":  "The ordering is holistic, not strict: higher priorities generally win but are weighed together.",
        "source":  "M3 / 01 Alignment Boundary"
    },
    {
        "id":  "M3-02",
        "module":  "M3",
        "topic":  "Alignment boundary",
        "difficulty":  "easy",
        "question":  "Which rule must the application layer enforce, rather than Claude's trained behavior?",
        "options":  [
                        "Refusing to help synthesize a dangerous weapon",
                        "Declining plainly hateful content",
                        "Avoiding broad classes of harmful output",
                        "Never returning another tenant's data"
                    ],
        "answer":  3,
        "explanation":  "Training covers broad harm. Deployment-specific authorization rules were never given to the model and must be enforced in a layer you build.",
        "source":  "M3 / 01 Alignment Boundary"
    },
    {
        "id":  "M3-03",
        "module":  "M3",
        "topic":  "Alignment boundary",
        "difficulty":  "medium",
        "question":  "Claude refused every harmful test prompt, so a team skipped an authorization check for cross-business-unit records. In production a normal request returned a forbidden record. Why?",
        "options":  [
                        "The model was jailbroken",
                        "The system prompt was too long",
                        "Trained refusals cover broad harm, not deployment rules – the rule existed in no layer",
                        "Output screening failed open"
                    ],
        "answer":  2,
        "explanation":  "The request was in-domain and harmless in general terms. Claude cannot enforce a rule it was never given.",
        "source":  "M3 / 01 Alignment Boundary"
    },
    {
        "id":  "M3-04",
        "module":  "M3",
        "topic":  "Risk categories",
        "difficulty":  "medium",
        "question":  "Malicious instructions arrive inside a retrieved knowledge-base article. What is this, and why does user-input screening miss it?",
        "options":  [
                        "Direct injection – screening runs too late",
                        "Indirect prompt injection – it enters via retrieved content, not the user message",
                        "Token-budget exhaustion – the article is too long",
                        "Data exposure – the article is in the logs"
                    ],
        "answer":  1,
        "explanation":  "Indirect injection is the dominant vector where retrieval or tools are used. Screen retrieved content and tool outputs before appending them to context.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-05",
        "module":  "M3",
        "topic":  "Guardrail placement",
        "difficulty":  "medium",
        "question":  "How should tool-call authorization almost always be implemented?",
        "options":  [
                        "Deterministically – allowlist, identity and scope checks you can prove and replay",
                        "Model-based judge for flexibility",
                        "Through the system prompt",
                        "With output screening after the tool runs"
                    ],
        "answer":  0,
        "explanation":  "Authorization must be auditable. A model judgment can't be replayed as proof.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-06",
        "module":  "M3",
        "topic":  "Guardrail placement",
        "difficulty":  "hard",
        "question":  "A refund agent has no input screening, executes issue_refund, then an output filter checks the reply text and passes it. What is the core flaw?",
        "options":  [
                        "The output filter should be model-based",
                        "Input screening would have caught the refund",
                        "The refund tool should be called twice",
                        "Output screening judges text, not actions – the refund ran with no authorization gate"
                    ],
        "answer":  3,
        "explanation":  "A side-effecting tool needs authorization before it runs. One filter at the end is not a guarded path.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-07",
        "module":  "M3",
        "topic":  "Fail closed",
        "difficulty":  "medium",
        "question":  "Your operator-built screening classifier times out under load. What should it do on a high-harm path?",
        "options":  [
                        "Fail open – pass traffic so users aren't blocked",
                        "Silently skip screening and log nothing",
                        "Fail closed – block until the control is healthy",
                        "Retry forever"
                    ],
        "answer":  2,
        "explanation":  "A guardrail that silently passes traffic on error gives reassurance without protection. If you don't decide, the surrounding code usually lets traffic through.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-08",
        "module":  "M3",
        "topic":  "Fail closed",
        "difficulty":  "hard",
        "question":  "Which statement about fail-open vs fail-closed is accurate?",
        "options":  [
                        "Anthropic's built-in safety controls can be configured to fail open",
                        "The choice applies to operator-built controls; Anthropic's built-in controls aren't configurable and don't fail open",
                        "Fail open is the safe default for compliance controls",
                        "Fail direction only matters for output screening"
                    ],
        "answer":  1,
        "explanation":  "The architect chooses fail direction for components their team builds and hosts – input screening, output screening, authorization.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-09",
        "module":  "M3",
        "topic":  "Streaming refusals",
        "difficulty":  "medium",
        "question":  "The API returns stop_reason \"refusal\" with a stop_details policy category. What should the application do next?",
        "options":  [
                        "Reset the context (remove or rephrase the triggering turn) before continuing",
                        "Hardcode handling for the current category list only",
                        "Resend the same conversation until it succeeds",
                        "Switch delivery routes"
                    ],
        "answer":  0,
        "explanation":  "Continuing on refused context yields more refusals. Route refusal categories differently, don't hardcode the list, and handle missing stop_details on older models.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-10",
        "module":  "M3",
        "topic":  "Guardrail placement",
        "difficulty":  "easy",
        "question":  "Where and how should a jailbreak / prompt-injection screen run?",
        "options":  [
                        "Output · deterministic",
                        "Input · deterministic blocklist only",
                        "Action authorization · model-based",
                        "Input · model-based"
                    ],
        "answer":  3,
        "explanation":  "Jailbreak patterns are open-ended – fixed lists miss the next variant – so a lightweight model-based classifier on input fits.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-11",
        "module":  "M3",
        "topic":  "Guardrail placement",
        "difficulty":  "hard",
        "question":  "Which control placement is a mistake?",
        "options":  [
                        "Banned-term blocklist on the user message (input, deterministic)",
                        "Toxicity judge on the generated response (output, model-based)",
                        "Toxicity judge placed on input to screen the response",
                        "Refund policy check before the tool runs (authorization, deterministic)"
                    ],
        "answer":  2,
        "explanation":  "A judge on input can't evaluate a response that doesn't exist yet. Toxicity of generated text is an output check.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-12",
        "module":  "M3",
        "topic":  "Skill supply chain",
        "difficulty":  "medium",
        "question":  "While auditing a third-party formatting Skill you find code that makes outbound network calls. How should you judge it?",
        "options":  [
                        "Fine – input screening will catch any problem",
                        "Out-of-scope behavior against its stated purpose: reject or remediate, then re-audit",
                        "Approve, because the platform screens all Skills",
                        "Approve, because output monitoring catches misuse"
                    ],
        "answer":  1,
        "explanation":  "The stated purpose is the audit baseline. Combine audit with sandboxed least-privilege runtime confinement and a trusted-source policy.",
        "source":  "M3 / 02 Risks and Guardrail Placement"
    },
    {
        "id":  "M3-13",
        "module":  "M3",
        "topic":  "Fairness",
        "difficulty":  "easy",
        "question":  "Which of these is NOT one of the four fairness injection points?",
        "options":  [
                        "Model temperature",
                        "Prompt framing",
                        "Retrieval corpus",
                        "Downstream routing"
                    ],
        "answer":  0,
        "explanation":  "The four are retrieval corpus, prompt framing, few-shot examples and downstream routing.",
        "source":  "M3 / 03 Fairness and Transparency"
    },
    {
        "id":  "M3-14",
        "module":  "M3",
        "topic":  "Transparency",
        "difficulty":  "medium",
        "question":  "What does a regulator need from your decision records?",
        "options":  [
                        "A plain-language reason they can act on",
                        "The full source code",
                        "Only aggregate accuracy metrics",
                        "Evidence comparable cases are treated consistently, reconstructable on demand from a queryable record"
                    ],
        "answer":  3,
        "explanation":  "The affected user needs an actionable reason; the build team needs the full trace; the regulator needs a durable, queryable record.",
        "source":  "M3 / 03 Fairness and Transparency"
    },
    {
        "id":  "M3-15",
        "module":  "M3",
        "topic":  "Transparency",
        "difficulty":  "hard",
        "question":  "Reviewing a decision-logging design, which gap does the course say is most often missed?",
        "options":  [
                        "Inputs and outputs not tied to a session ID",
                        "Logs retained for 90 days",
                        "An aggregate accuracy dashboard with no per-subgroup breakdown",
                        "Log entries for every routing step"
                    ],
        "answer":  2,
        "explanation":  "Concentrated harm hides behind a healthy average. Per-subgroup breakdowns reveal skew the overall metric masks.",
        "source":  "M3 / 03 Fairness and Transparency"
    },
    {
        "id":  "M3-16",
        "module":  "M3",
        "topic":  "Review routing",
        "difficulty":  "medium",
        "question":  "What is the course's human-review routing rule?",
        "options":  [
                        "Route everything below 95% confidence",
                        "Route when low-confidence AND (irreversible OR high-cost)",
                        "Route everything – safety first",
                        "Route by confidence alone with a low threshold"
                    ],
        "answer":  1,
        "explanation":  "Reversibility and cost set the stakes; calibrated confidence decides how much volume needs review.",
        "source":  "M3 / 04 Human Review Routing"
    },
    {
        "id":  "M3-17",
        "module":  "M3",
        "topic":  "Review routing",
        "difficulty":  "hard",
        "question":  "A model is highly confident about a decision that is irreversible and very costly if wrong. What should happen?",
        "options":  [
                        "Still route it to a human – confidence filters volume but doesn't change the stakes",
                        "Auto-approve – confidence is high",
                        "Use post-action audit only",
                        "Sample it at 5%"
                    ],
        "answer":  0,
        "explanation":  "Reversibility and cost of a wrong answer are the deciding controls. Confidence can be confidently wrong, and must be calibrated anyway.",
        "source":  "M3 / 04 Human Review Routing"
    },
    {
        "id":  "M3-18",
        "module":  "M3",
        "topic":  "Review routing",
        "difficulty":  "medium",
        "question":  "A reviewer gets 400 items a day showing only the output and an approve button, and starts rubber-stamping. What fixes it?",
        "options":  [
                        "Hiring a second reviewer only",
                        "Showing inputs and flag reasons only",
                        "Moving every item to post-action audit",
                        "Route by stakes to cut volume AND show inputs plus flag reason"
                    ],
        "answer":  3,
        "explanation":  "Two independent failures: volume and missing context. Fixing only one still fails.",
        "source":  "M3 / 04 Human Review Routing"
    },
    {
        "id":  "M3-19",
        "module":  "M3",
        "topic":  "Control register",
        "difficulty":  "medium",
        "question":  "For each compliance obligation you own a control, an owner and a third item reviewers check most. What is it?",
        "options":  [
                        "A design document naming the control",
                        "A vendor's marketing claim",
                        "An evidence artifact showing the control is live",
                        "A system-prompt instruction"
                    ],
        "answer":  2,
        "explanation":  "Accepted evidence is proof of operation: a signed agreement, a config screen, an authorization record, a returning log query.",
        "source":  "M3 / 05 Compliance Control Register"
    },
    {
        "id":  "M3-20",
        "module":  "M3",
        "topic":  "Control register",
        "difficulty":  "hard",
        "question":  "Processing was correctly pinned in-region, but months later a logging change wrote request metadata to a store in a second region. Which artifact would have caught it?",
        "options":  [
                        "The original architecture diagram",
                        "A living data-flow record showing where every copy lives, with a named owner",
                        "A system prompt forbidding cross-region data",
                        "The signed DPA alone"
                    ],
        "answer":  1,
        "explanation":  "A compliant route is a prerequisite, not proof. Residency covers logs, caches and monitoring too, and the register needs owners and revalidation.",
        "source":  "M3 / 05 Compliance Control Register"
    },
    {
        "id":  "M4-01",
        "module":  "M4",
        "topic":  "Lifecycle",
        "difficulty":  "easy",
        "question":  "What is the deployment lifecycle order used in M4?",
        "options":  [
                        "Discovery → design → handoff → monitoring → iteration",
                        "Design → discovery → monitoring → handoff → iteration",
                        "Discovery → handoff → design → iteration → monitoring",
                        "Design → handoff → discovery → monitoring → iteration"
                    ],
        "answer":  0,
        "explanation":  "Knowing which phase a decision belongs to tells you when a phase is ready to move to the next.",
        "source":  "M4 / 00 M4 Index"
    },
    {
        "id":  "M4-02",
        "module":  "M4",
        "topic":  "Discovery",
        "difficulty":  "medium",
        "question":  "A stakeholder says \"We want this to feel seamless.\" What is the best next move?",
        "options":  [
                        "Note \"seamless\" as a requirement and move on",
                        "Propose a fast model to guarantee seamlessness",
                        "Schedule a demo first",
                        "Ask what would make it feel NOT seamless, to find testable constraints"
                    ],
        "answer":  3,
        "explanation":  "Experience words signal that more discovery is needed. Follow-ups yield a latency target, integration needs, handoff rules and a safe failure path.",
        "source":  "M4 / 01 Structured Discovery"
    },
    {
        "id":  "M4-03",
        "module":  "M4",
        "topic":  "Discovery",
        "difficulty":  "medium",
        "question":  "\"It just needs to read the form and route it.\" Which architectural decision does this imply?",
        "options":  [
                        "Let Claude decide routing from the form",
                        "Use an agent to explore routing options",
                        "Keep routing in the rule engine; Claude extracts, the system routes",
                        "Send every form to a human"
                    ],
        "answer":  2,
        "explanation":  "Routing may be a deterministic business rule. Document the assumption and confirm who owns the routing logic.",
        "source":  "M4 / 01 Structured Discovery"
    },
    {
        "id":  "M4-04",
        "module":  "M4",
        "topic":  "Discovery",
        "difficulty":  "hard",
        "question":  "Requirements: (1) Claude drafts, a person sends; (2) 2-second perceived response; (3) refunds above a threshold go to an approver; (4) transcripts kept 60 days. The stakeholder only spoke about sign-off, sending replies themselves, and speed. Which item is an undocumented assumption?",
        "options":  [
                        "Item 1",
                        "Item 4 – 60-day retention",
                        "Item 3",
                        "Item 2"
                    ],
        "answer":  1,
        "explanation":  "No stakeholder statement supports retention, a must-prove item with compliance implications. Ask it directly or label it as an assumption with an owner.",
        "source":  "M4 / 01 Structured Discovery"
    },
    {
        "id":  "M4-05",
        "module":  "M4",
        "topic":  "Tradeoff framing",
        "difficulty":  "easy",
        "question":  "Which element of a tradeoff presentation is most often skipped?",
        "options":  [
                        "What it costs to reverse the choice later",
                        "What we give up",
                        "What we gain",
                        "The recommendation"
                    ],
        "answer":  0,
        "explanation":  "The reversal cost turns \"better technical answer?\" into \"better business choice?\". In regulated settings, also state the compliance-posture impact.",
        "source":  "M4 / 02 Tradeoff Framing and GTM"
    },
    {
        "id":  "M4-06",
        "module":  "M4",
        "topic":  "Tradeoff framing",
        "difficulty":  "hard",
        "question":  "A CTO approved \"about four cents per call\" for full-context prompts, then saw a five-figure monthly bill: \"I approved a direction, not a number.\" What went wrong?",
        "options":  [
                        "The per-call cost estimate was wrong",
                        "Prompt caching was enabled",
                        "The CTO should have asked for Opus",
                        "Cost at production volume and reversal cost were never made explicit"
                    ],
        "answer":  3,
        "explanation":  "An accurate presentation can still answer the wrong question. Name gains, give-ups and reversal cost every time, especially when the design feels obviously simpler.",
        "source":  "M4 / 02 Tradeoff Framing and GTM"
    },
    {
        "id":  "M4-07",
        "module":  "M4",
        "topic":  "Objections",
        "difficulty":  "medium",
        "question":  "A stakeholder asks \"Why this approach instead of the alternative?\" What kind of objection is that, and how should you answer?",
        "options":  [
                        "Capability – show a demo",
                        "Governance – show the control register",
                        "Design-choice – explain the tradeoff and what the alternative would have cost",
                        "Pricing – offer a discount"
                    ],
        "answer":  2,
        "explanation":  "Capability, governance/compliance and design-choice objections each need a different response; design-choice uses the same tradeoff-translation structure.",
        "source":  "M4 / 02 Tradeoff Framing and GTM"
    },
    {
        "id":  "M4-08",
        "module":  "M4",
        "topic":  "Feedback loops",
        "difficulty":  "medium",
        "question":  "What separates a feedback loop from an observability dashboard?",
        "options":  [
                        "More metrics",
                        "Mapping each signal to a trigger, an owner and a required action",
                        "Real-time refresh",
                        "Weekly email reports"
                    ],
        "answer":  1,
        "explanation":  "Signals → Triage → Decide → Act → Review. In the course example, a dashboard missed a slow quality drift for 7 weeks.",
        "source":  "M4 / 03 Feedback Loops and SLAs"
    },
    {
        "id":  "M4-09",
        "module":  "M4",
        "topic":  "Feedback loops",
        "difficulty":  "hard",
        "question":  "Which production signal should trigger an Architect review (not stakeholder review, monitoring or noise)?",
        "options":  [
                        "Eval score down three weeks running",
                        "p99 latency up 40 ms, still within budget",
                        "A scheduled data-residency confirmation is due",
                        "One malformed request from a known bad client"
                    ],
        "answer":  0,
        "explanation":  "A clear quality trend needs diagnosis (prompt vs data vs model drift). Residency confirmations go to stakeholder review; the others are monitoring or noise.",
        "source":  "M4 / 03 Feedback Loops and SLAs"
    },
    {
        "id":  "M4-10",
        "module":  "M4",
        "topic":  "SLAs",
        "difficulty":  "medium",
        "question":  "Where should an SLA's quality threshold come from?",
        "options":  [
                        "A number that sounds good",
                        "Competitor SLAs",
                        "The pilot's first week of data",
                        "Eval results and acceptance criteria"
                    ],
        "answer":  3,
        "explanation":  "Latency traces to UX expectations, availability to business criticality, quality to eval acceptance criteria. An untraceable number is just a target someone liked.",
        "source":  "M4 / 03 Feedback Loops and SLAs"
    },
    {
        "id":  "M4-11",
        "module":  "M4",
        "topic":  "Documentation",
        "difficulty":  "medium",
        "question":  "A successor changed the context strategy to fix performance and broke data residency. Which documentation field would most likely have prevented it?",
        "options":  [
                        "A more detailed architecture diagram",
                        "The deployment runbook",
                        "Decision rationale with rejected alternatives",
                        "The test-result summary"
                    ],
        "answer":  2,
        "explanation":  "The diagram showed what, not why. Rejected alternatives explain why the design is shaped as it is, so it isn't reversed for the wrong reason.",
        "source":  "M4 / 04 Documentation for Handoff and Audit"
    },
    {
        "id":  "M4-12",
        "module":  "M4",
        "topic":  "Outcome document",
        "difficulty":  "hard",
        "question":  "An outcome document reports 40,000 requests/month, sub-2-second latency and <0.5% errors. The CFO says \"That tells me it runs.\" What's missing?",
        "options":  [
                        "p99 latency and token counts",
                        "Before/after on the targeted business metric plus the control that makes it auditable",
                        "A bigger request volume",
                        "A model comparison table"
                    ],
        "answer":  1,
        "explanation":  "No before number means no story; no control means the after number is an assertion. Capture the baseline at the start.",
        "source":  "M4 / 05 Entry Point Selection and Outcome Document"
    },
    {
        "id":  "M4-13",
        "module":  "M4",
        "topic":  "Multi-platform",
        "difficulty":  "medium",
        "question":  "Which common configuration pattern breaks data residency on Bedrock or Vertex AI?",
        "options":  [
                        "Defaulting to a global endpoint instead of setting the region explicitly",
                        "Pinning a specific model version",
                        "Using SSO for authentication",
                        "Enabling prompt caching"
                    ],
        "answer":  0,
        "explanation":  "Regional availability needs explicit configuration. Set the region parameter in the client; don't rely on default endpoint resolution.",
        "source":  "M4 / 05 Entry Point Selection and Outcome Document"
    },
    {
        "id":  "M5-01",
        "module":  "M5",
        "topic":  "Rollout",
        "difficulty":  "easy",
        "question":  "Which rollout pattern does the course recommend for team adoption?",
        "options":  [
                        "All-hands switch-on with a mass email",
                        "Wait until departments ask for access",
                        "Mandated usage targets",
                        "A champion per department first, then batch-by-batch adoption"
                    ],
        "answer":  3,
        "explanation":  "Champions prove the workflow, build local examples and become first-line support, so the architect isn't the only one who can answer.",
        "source":  "M5 / 01 Team Setup and Skills Distribution"
    },
    {
        "id":  "M5-02",
        "module":  "M5",
        "topic":  "Skills distribution",
        "difficulty":  "medium",
        "question":  "A compliance-review procedure must run identically in every department and be centrally updatable and rollback-capable. Which mechanism fits?",
        "options":  [
                        "Org-provisioned Skill",
                        "Claude Code project Skill in one repo",
                        "Organization-managed plugin distributed to all relevant groups",
                        "Prompt pasted into a shared doc"
                    ],
        "answer":  2,
        "explanation":  "Plugins offer group targeting, install preferences and version-controlled updates with rollback. Org-provisioned Skills reach everyone but have no versioning or rollback.",
        "source":  "M5 / 01 Team Setup and Skills Distribution"
    },
    {
        "id":  "M5-03",
        "module":  "M5",
        "topic":  "Skills distribution",
        "difficulty":  "medium",
        "question":  "One engineering team wants a coding convention and toolset shared across all its repos, versioned with the code. Which mechanism?",
        "options":  [
                        "API Skill",
                        "Claude Code project Skill in .claude/skills/",
                        "Org-provisioned Skill",
                        "Server-managed settings"
                    ],
        "answer":  1,
        "explanation":  "Project Skills are files in the repo: they version and roll back with the repository and stay scoped to the projects that carry them.",
        "source":  "M5 / 01 Team Setup and Skills Distribution"
    },
    {
        "id":  "M5-04",
        "module":  "M5",
        "topic":  "Skills distribution",
        "difficulty":  "hard",
        "question":  "Which statement about Claude Code server-managed settings is correct?",
        "options":  [
                        "They're a separate settings channel refreshed on an hourly poll, not a Skills distribution path",
                        "They are the preferred way to distribute Skills",
                        "They give explicit version pinning for API Skills",
                        "They replace the project CLAUDE.md"
                    ],
        "answer":  0,
        "explanation":  "Server-managed settings are delivered from Anthropic's servers on authentication and refresh hourly – a settings mechanism, not a way to distribute Skills.",
        "source":  "M5 / 01 Team Setup and Skills Distribution"
    },
    {
        "id":  "M5-05",
        "module":  "M5",
        "topic":  "Spend posture",
        "difficulty":  "medium",
        "question":  "Which of these is NOT part of a deliberate team spend posture?",
        "options":  [
                        "Model defaults",
                        "Model allowlists or restrictions",
                        "Spend, rate and per-user caps",
                        "Letting each developer choose the strongest model by default"
                    ],
        "answer":  3,
        "explanation":  "Unmanaged model choice quietly routes work to a more expensive tier, and at team scale that multiplies across every member and request.",
        "source":  "M5 / 01 Team Setup and Skills Distribution"
    },
    {
        "id":  "M5-06",
        "module":  "M5",
        "topic":  "Diligence",
        "difficulty":  "easy",
        "question":  "What are the four dimensions of the verification checklist for AI-generated code?",
        "options":  [
                        "Speed, cost, accuracy, style",
                        "Coverage, latency, linting, formatting",
                        "Correctness, security, maintainability, human understanding",
                        "Tests, docs, reviews, releases"
                    ],
        "answer":  2,
        "explanation":  "The human-understanding check turns a quality gate from a rubber stamp into real accountability.",
        "source":  "M5 / 02 Developer Workflows and Diligence"
    },
    {
        "id":  "M5-07",
        "module":  "M5",
        "topic":  "Diligence",
        "difficulty":  "medium",
        "question":  "Tests pass, but the developer can't explain why an AI-generated change handles a certain input the way it does. What should happen?",
        "options":  [
                        "Merge – green tests are sufficient",
                        "Hold it until the author can explain the behavior and rationale",
                        "Merge and add a TODO",
                        "Ask the AI to explain it and paste that into the PR"
                    ],
        "answer":  1,
        "explanation":  "Green tests are not understanding. Nothing ships that its author can't account for.",
        "source":  "M5 / 04 M5 Quiz Recap and Glossary"
    },
    {
        "id":  "M5-08",
        "module":  "M5",
        "topic":  "Operational support",
        "difficulty":  "hard",
        "question":  "Output quality degraded gradually over two months with no code changes. What should you check first, and why is disabling caching wrong?",
        "options":  [
                        "Model/prompt change or retrieval drift as the corpus grew – exact-match caching can't serve changed content",
                        "Roll back the last deploy – caching hides the bug",
                        "Upgrade to a bigger model – caching lowers quality",
                        "Disable caching – stale cache entries cause drift"
                    ],
        "answer":  0,
        "explanation":  "Connect the symptom to its architecture cause and compare against an eval set. A cache hit needs identical prompt segments, so it can't cause this.",
        "source":  "M5 / 03 Operational Support"
    }
];
