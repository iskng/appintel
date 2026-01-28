# Editorial Plan - Agentic Software Development Course

> Generated: January 2025
> Overall Progress: 144/144 pages (100% content complete)
> Word Count: ~156,400 / ~144,000 target

## Current Task

**COURSE COMPLETE - All 12 modules and exercises finished**

## Module Progress

| Module | Status | Pages | Exercise |
|--------|--------|-------|----------|
| 1. Introduction to ASD | Complete | 12/12 | Complete |
| 2. The Agent Mental Model | Complete | 12/12 | Complete |
| 3. Context Engineering Fundamentals | Complete | 12/12 | Complete |
| 4. Context Engineering Deep Dive | Complete | 12/12 | Complete |
| 5. Output Validation and Iteration | Complete | 12/12 | Complete |
| 6. Git Workflows for ASD | Complete | 12/12 | Complete |
| 7. Security, IP, and Compliance | Complete | 12/12 | Complete |
| 8. Code Review and QA | Complete | 12/12 | Complete |
| 9. Working with Existing Codebases | Complete | 12/12 | Complete |
| 10. MCP Servers | Complete | 12/12 | Complete |
| 11. Agent Skills and Automation | Complete | 12/12 | Complete |
| 12. Judgment and Personal Workflow | Complete | 12/12 | Complete |

## Current Module Plan

**Module 12: Judgment, Limitations, and Personal Workflow**
> Generated: 2026-01-26
> Based on outline section 12.1-12.4 and research

### Page Breakdown

- [x] Page 1: Tasks where agents struggle - Success rates by task type (documentation 84%, bug fixes 64%, refactoring 50%); multi-file refactoring failures; performance optimization (90% of AI suggestions incorrect or no benefit); legacy code and domain-specific logic; UI/frontend limitations; why templated tasks succeed and judgment tasks fail
- [x] Page 2: Context that can't be conveyed - Tacit and implicit knowledge; tribal knowledge and undocumented conventions; historical context (decisions whose rationale was lost); organizational dynamics and political considerations; the session reset problem (every session starts from scratch); enterprise-specific context that's too vast to provide [EDITED]
- [x] Page 3: Agent failure modes and signatures - Taxonomy of PR failures (38% abandonment, 27% duplicates, 17% CI failures, 3% incorrect); silent failures (removed safety checks, fake output); loop behavior and context pollution; syntax errors from truncation; warning signs of degrading sessions; the beautiful-but-wrong code problem [EDITED]
- [x] Page 4: Reliability statistics and benchmarks - PR merge rates (71% overall, 59% Claude Code, 83% Codex); SWE-bench reality gap (70% on cleaned vs 23% on realistic); private codebase scores (14-17%); 20-step workflow math (95%^20 = 36% success); security failure rates (45% contain vulnerabilities); code reproducibility (68%) [EDITED]
- [x] Page 5: The confidence calibration problem - AI overconfidence research (CMU findings); why models hallucinate (training rewards guessing); METR study paradox (expected +24%, actual -19%, believed +20%); Stack Overflow trust statistics (46% distrust, only 3% highly trust); Simon Willison's "beautiful but wrong" observation; recognizing when confidence exceeds capability [EDITED]
- [x] Page 6: When traditional approaches win - Tasks where agents consistently fail; context that can't be conveyed; time/benefit analysis for different task types; hybrid approaches (agent for scaffold, human for optimization); the expert consensus ("copilots not autopilots"); maintaining agency in software design
- [x] Page 7: Auditing your current workflow - Time allocation assessment; identifying repetitive tasks suitable for AI; integration compatibility checklist; value proposition validation; adoption health metrics by sector (tech 65-75% healthy); the crawl-walk-run adoption strategy (crawl/walk/run/scale phases) [EDITED]
- [x] Page 8: High-impact integration points - Where AI adds most value (test generation 40-60% faster, documentation 60-80% less effort, boilerplate 30-50% reduction); case study results (Fidelity doubled speed, Qodo saved 450K dev hours); what works less well; red flags that predict failure [EDITED]
- [x] Page 9: Building habits and muscle memory - The skill atrophy warning (forgetting basic syntax); core habit formation strategies (think before you prompt, ask-don't-copy); quality control reflexes; version control discipline (commits as save points); progressive skill development from tab completion to multi-tool mastery; the golden rule (AI for "how", you decide "what" and "why") [EDITED]
- [x] Page 10: Measuring your own productivity - Quantitative findings (7.3 hours/week saved, 55% faster task completion); the METR counterpoint (experienced devs 19% slower); what to measure (cycle times, delivery velocity, not lines of code); hidden productivity paradox (66% spend extra time fixing near-misses); honest self-assessment techniques [EDITED]
- [x] Page 11: Following tool evolution - Claude Code's 176 updates in 2025; tracking changelogs and releases; community resources (Discord, Reddit, newsletters); key newsletters (Latent Space, Simon Willison, The New Stack); experimentation frameworks (SWE-bench, Code Arena); monitoring benchmarks; the "vibe coding" phenomenon and its 2025 hangover [EDITED]
- [x] Page 12: The changing landscape - Expert predictions for 2026 (75% companies investing, 40% enterprise apps embedding agents); market growth ($7.8B to $52B by 2030); key trends (experimentation to production, multi-agent orchestration, balanced architecture 90% deterministic/10% agentic); challenges (shadow agents, reliability trough); course synthesis and the path forward [EDITED]
- [x] Exercise: Design and document your personal ASD workflow - Audit current workflow; identify high-impact integration points; create CLAUDE.md for a project; implement spec-first development pattern; measure baseline productivity; apply workflow to a real task; retrospective and refine (Repository: cli/cli)

### Research Summary

Key findings that inform this module:

**Agent Limitations:**
- GitHub study of 33,596 agent-authored PRs: documentation 84% merge rate, bug fixes 64%, refactoring/tests 50%
- CodeFlash research: 90% of AI-suggested optimizations incorrect or provide no benefit; 62% had incorrect behavior
- SWE-bench reality gap: 70%+ on cleaned benchmarks, only 23% on realistic conditions, 14-17% on private codebases
- Silent failures most dangerous: removed safety checks, fake output matching expected format
- 20-step workflow at 95% per-step success = only 36% end-to-end success

**Confidence Calibration:**
- CMU research: AI remains overconfident even when wrong; humans adjust expectations retroactively, LLMs don't
- OpenAI explains: "Language models hallucinate because training rewards guessing over acknowledging uncertainty"
- METR study: developers expected +24% speed, actual -19% slower, still believed +20% faster afterward
- Stack Overflow 2025: 46% distrust AI accuracy (up from 31% in 2024), only 3% "highly trust"

**Workflow Integration:**
- Boris Cherny's workflow: Plan mode first, 5 local + 5-10 remote sessions in parallel, CLAUDE.md for mistakes/practices
- Spec-first pattern: brainstorm → spec.md → prompt plan → sequential execution ("waterfall in 15 minutes")
- JetBrains 2025: 90% of developers save 1+ hour/week, 20% save 8+ hours/week
- High-value tasks: test generation (40-60% faster), documentation (60-80% less effort), boilerplate (30-50% reduction)
- METR counterpoint: experienced developers (5+ years on codebase) took 19% longer with AI tools

**Staying Current:**
- Claude Code shipped 176 updates in 2025
- Key newsletters: Latent Space, Simon Willison's blog, The New Stack
- SWE-bench Pro leaderboard: Claude Opus 4.5 at 45.89%, GPT-5 at 41.78%
- MCP has 97M+ monthly SDK downloads; donated to Linux Foundation's AAIF
- 85% of developers regularly use AI tools by end of 2025

**Future Directions:**
- Deloitte: 75% of companies will invest in agentic AI by end of 2026
- Gartner: 40% of enterprise apps will embed agents by 2026 (up from <5% in 2025)
- Market growth: $7.8B to $52B by 2030
- Challenges: shadow agents, reliability in "trough of disillusionment"
- Balanced architecture recommendation: ~90% deterministic workflows, ~10% agentic

### Technical Details to Get Right

- SWE-bench Pro scores (January 2026): Claude Opus 4.5 (45.89%), Claude 4.5 Sonnet (43.60%), Gemini 3 Pro Preview (43.30%), GPT-5 High (41.78%)
- PR merge rates: overall 71.48%, Claude Code 59.04%, Codex 82.59%
- Task success by type: documentation 84%, CI/build 74-79%, bug fixes 64%, performance 55%, refactoring/tests 50%
- Security failure rate: 45% of AI-generated code contains vulnerabilities (Veracode 2025)
- Productivity metrics: 7.3 hours/week average saved, 55% faster task completion (GitHub/Accenture)
- Adoption health: 30-40% weekly active = healthy, <20% = warning sign
- Trust statistics: 46% distrust, 33% trust, 3% highly trust (Stack Overflow 2025)
- Word of the Year 2025: "vibe coding" (Collins Dictionary)

## Previous Module Plans

### Module 11: Agent Skills and Advanced Automation (Complete)
> Generated: 2026-01-26

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: charmbracelet/gum)

### Module 10: MCP Servers (Complete)
> Generated: 2026-01-26

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: lerocha/chinook-database)

### Module 9: Working with Existing Codebases (Complete)
> Generated: 2026-01-26

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: knadh/koanf)

### Module 8: Code Review and QA with AI Assistance (Complete)
> Generated: 2026-01-26

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: httpie/cli)

### Module 7: Security, IP, and Compliance (Complete)
> Generated: 2026-01-25

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: boxyhq/saas-starter-kit)

### Module 6: Git Workflows for ASD (Complete)
> Generated: 2026-01-21

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: charmbracelet/huh)

### Module 5: Output Validation and Iteration (Complete)
> Generated: 2026-01-21

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: vercel/ms)

### Module 4: Context Engineering Deep Dive (Complete)
> Generated: 2026-01-18

- [x] Page 1-12: Complete
- [x] Exercise: Complete

### Module 3: Context Engineering Fundamentals (Complete)
> Generated: January 2026

- [x] Page 1-12: Complete
- [x] Exercise: Complete

### Module 2: The Agent Mental Model (Complete)
> Generated: January 2026

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: Stevenic/vectra)

## Research Gaps

- [x] Claude Code current features and commands (researched Jan 2026)
- [x] Codex current features and workflow (researched Jan 2026)
- [x] Codebase exploration and legacy modernization with AI (researched Jan 2026)
- [x] MCP server ecosystem (researched Jan 2026)
- [x] Agent skills and hooks systems (researched Jan 2026)
- [x] Multi-agent orchestration patterns (researched Jan 2026)
- [x] CI/CD integration with coding agents (researched Jan 2026)
- [x] Agent limitations and failure modes (researched Jan 2026)
- [x] Personal workflow integration patterns (researched Jan 2026)
- [x] AI tool evolution and future directions (researched Jan 2026)

## Completed

- [x] Project setup and structure - January 2025
- [x] Outline complete - January 2025
- [x] Style guide complete - January 2025
- [x] Terminology guide complete - January 2025

## Notes

### Key Decisions
- ASD is terminology we are coining (do not research it)
- One page (~1000 words) per writing loop
- PLANNING_PROMPT runs once per module to generate page breakdown
- Exercise is final loop of each module
- outline/structure.md is source of truth for topics
- Page breakdowns generated after research, not upfront
