# Editorial Plan - Agentic Software Development Course

> Generated: January 2025
> Overall Progress: 24/144 pages (~17% complete)
> Word Count: ~27,250 / ~144,000 target

## Current Task

**Module 3, Page 1: What is context engineering?**

## Module Progress

| Module | Status | Pages | Exercise |
|--------|--------|-------|----------|
| 1. Introduction to ASD | Complete | 12/12 | Complete |
| 2. The Agent Mental Model | Complete | 12/12 | Complete |
| 3. Context Engineering Fundamentals | Planning complete | 0/12 | - |
| 4. Context Engineering Deep Dive | Not started | 0/12 | - |
| 5. Output Validation and Iteration | Not started | 0/12 | - |
| 6. Git Workflows for ASD | Not started | 0/12 | - |
| 7. Security, IP, and Compliance | Not started | 0/12 | - |
| 8. Code Review and QA | Not started | 0/12 | - |
| 9. Working with Existing Codebases | Not started | 0/12 | - |
| 10. MCP Servers | Not started | 0/12 | - |
| 11. Agent Skills and Automation | Not started | 0/12 | - |
| 12. Judgment and Personal Workflow | Not started | 0/12 | - |

## Current Module Plan

**Module 3: Context Engineering Fundamentals**
> Generated: 2026-01-11
> Based on outline section 3.1-3.4 and research

### Page Breakdown

- [ ] Page 1: What is context engineering? - Defining context engineering as the full information ecosystem; distinguishing from prompt engineering; why vibe coding fails
- [ ] Page 2: The context hierarchy - The three-layer model (project → conversation → prompt); what belongs at each level; how layers interact
- [ ] Page 3: Common context failures and their symptoms - The five failure patterns (memory/forgetting, confusion, brittleness, hallucination, quality degradation); diagnosis techniques
- [ ] Page 4: Project context fundamentals - Files and folders that shape agent behavior; code organization as implicit context; naming conventions that help agents
- [ ] Page 5: Documentation as context - Why human-oriented docs fail agents; modular documentation patterns; context-specific chunking; avoiding context overload
- [ ] Page 6: Tool configurations as context - CLAUDE.md, AGENTS.md, and .cursorrules as the "request model"; reference application anchoring; the MCP extension pattern
- [ ] Page 7: Conversation context mechanics - What persists vs what fades; the U-shaped attention curve; token economy and compression; client-side memory management
- [ ] Page 8: Context pollution - Definition, causes, and quantitative measurement (cosine similarity framework); recognition symptoms; recovery techniques (re-anchoring, reset, clarification loops)
- [ ] Page 9: Strategic context front-loading - The hybrid approach (pre-load + just-in-time retrieval); what to front-load vs retrieve dynamically; progressive disclosure patterns
- [ ] Page 10: Anatomy of an effective prompt - Structure (context + instruction); specificity vs flexibility tradeoffs; task-dependent optimal verbosity (100 words vs 200+ words)
- [ ] Page 11: Prompt patterns that work - Explore-plan-code-verify workflow; test-as-specification; persona-based prompting; decomposition patterns; skeleton priming
- [ ] Page 12: Prompt anti-patterns and smells - Vagueness, missing context, negative constraints, single-responsibility violations, formatting ambiguity; the 95% first-attempt rule
- [ ] Exercise: Given a complex feature request, construct three different prompts varying in context approach (minimal, front-loaded, test-driven); execute each and compare results

### Research Summary

Key findings that inform this module:
- Context engineering is "the full information ecosystem that fills the context window" vs prompt engineering's focus on instruction crafting
- Most AI agent failures are context failures, not model failures - poor context management is the primary cause
- Multi-turn conversations show 39% average performance drop vs single-turn; code generation especially vulnerable
- Context pollution is quantifiable using cosine similarity: <0.10 aligned, 0.10-0.25 mild drift, 0.25-0.45 noticeable deviation, >0.45 high risk
- Optimal prompt specificity is task-dependent: simpler tasks plateau at ~100 words, complex domains improve through 200+ words
- Test-as-specification outperforms narrative descriptions in code generation (231/315 vs 222/315 successful attempts)
- 95%+ of successful code implementations happen in the first prompt attempt - initial prompt quality is critical
- "Rules didn't constrain agents; they unlocked deeper work by reducing environmental uncertainty"

### Technical Details to Get Right

- Context hierarchy: project (files, architecture) → conversation (session history) → prompt (immediate instruction)
- Context pollution thresholds: <0.10 continue, 0.10-0.25 monitor, 0.25-0.45 clarify/refocus, >0.45 reset
- Failure categories: memory/forgetting, context confusion, brittleness, hallucination, quality degradation
- GitClear finding: 2-3x higher code duplication in AI-generated code when vibe coding used
- Position matters: U-shaped attention prioritizes beginning/end of context; middle-section information degrades
- Prompt specificity: I/O specifications, edge-case handling, stepwise breakdowns have highest impact
- Recovery techniques: re-anchoring (restate objective), context reset (fresh start), batch context (single fresh prompt), clarification loops
- Just-in-time retrieval: lightweight identifiers + dynamic loading outperforms exhaustive front-loading
- Test-first pattern: tests provide clearer guidance than abstract problem descriptions
- Multi-turn degradation: linear patterns safer for coding than exploratory tree patterns

## Previous Module Plans

### Module 2: The Agent Mental Model (Complete)
> Generated: January 2026

- [x] Page 1-12: Complete
- [x] Exercise: Complete (Repository: Stevenic/vectra)

## Research Gaps

- [x] Claude Code current features and commands (researched Jan 2026)
- [x] Codex current features and workflow (researched Jan 2026)
- [ ] MCP server ecosystem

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
