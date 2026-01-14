# Terminology Guide - Agentic Software Development Course

> Consistent terminology prevents confusion. Use these terms exactly as defined.

## Core Terms

> Terms central to the project - must be used consistently

| Term | Definition | Usage Notes |
|------|------------|-------------|
| Agentic Software Development (ASD) | A development methodology where AI coding agents perform substantial development tasks under developer direction | Introduce full term in Module 1, then use ASD throughout. Not "agentic coding" or "AI-assisted development" |
| Agent | An AI system capable of autonomous action to complete multi-step tasks | Prefer "agent" over "AI", "model", or "assistant" when referring to Claude Code or Codex in action |
| Context engineering | The practice of deliberately structuring information available to AI agents to optimize their performance | Not "prompting" or "prompt engineering" - context engineering is broader |
| Context window | The maximum amount of text/tokens an agent can process in a single interaction | Use technical term; explain on first use |
| Prompt | A specific instruction or request given to an agent within a conversation | One component of context engineering, not a synonym |
| Session | A continuous conversation with an agent from start to reset | Distinguish from "conversation turn" |

## Preferred Terms

> When multiple words could work, prefer these

| Prefer | Instead Of | Rationale |
|--------|------------|-----------|
| agent | AI, model, LLM, assistant | More precise for coding tools doing work |
| context engineering | prompt engineering, prompting | Broader, more accurate term |
| direct | instruct, command | Reflects collaborative nature |
| generate | write, produce, create | Neutral term for agent output |
| validate | check, verify, review | Stronger implication of quality |
| iteration | refinement, improvement | Standard term for feedback loops |
| codebase | code base, repository | Consistent compound |
| worktree | work tree, working tree | Git standard (one word) |

## Terms to Avoid

> Don't use these terms

| Avoid | Use Instead | Rationale |
|-------|-------------|-----------|
| vibe coding | Agentic Software Development | Unprofessional; undersells the skill |
| AI assistant | agent | "Assistant" implies less capability |
| hallucination | confabulation, error, incorrect output | More precise; "hallucination" overused |
| magic | (describe the mechanism) | Never use for technical content |
| smart/intelligent | capable, effective | Anthropomorphizes inappropriately |
| easy/simple | straightforward, direct | Condescending; subjective |

## Capitalization

> Which terms are capitalized and when

| Term | Capitalization | Example |
|------|----------------|---------|
| Agentic Software Development | Always capitalize full term | "Agentic Software Development requires new skills" |
| ASD | Always capitalize acronym | "ASD workflows differ from traditional ones" |
| Claude Code | Always capitalize (product name) | "Claude Code supports MCP servers" |
| Codex | Always capitalize (product name) | "Codex handles tasks differently" |
| Model Context Protocol | Always capitalize (protocol name) | "Model Context Protocol enables extensions" |
| MCP | Always capitalize acronym | "MCP servers extend capabilities" |
| context engineering | Lowercase (general practice) | "Effective context engineering improves results" |
| context window | Lowercase (technical concept) | "The context window has limits" |
| agent | Lowercase (general term) | "The agent processes the request" |
| worktree | Lowercase (git feature) | "Create a new worktree for isolation" |

## Abbreviations and Acronyms

> Define on first use, then abbreviate

| Abbreviation | Full Form | First Use Example |
|--------------|-----------|-------------------|
| ASD | Agentic Software Development | "Agentic Software Development (ASD) transforms how developers work" |
| MCP | Model Context Protocol | "Model Context Protocol (MCP) enables agents to access external resources" |
| CI/CD | Continuous Integration/Continuous Deployment | Use without expansion (assumed knowledge) |
| IDE | Integrated Development Environment | Use without expansion (assumed knowledge) |
| CLI | Command Line Interface | Use without expansion (assumed knowledge) |
| API | Application Programming Interface | Use without expansion (assumed knowledge) |
| IP | Intellectual Property | "Intellectual Property (IP) concerns require clear policies" |
| QA | Quality Assurance | Use without expansion (assumed knowledge) |

## Names and Proper Nouns

> Consistent spelling of names

| Name | Correct Spelling | Notes |
|------|------------------|-------|
| Claude Code | Two words, both capitalized | Anthropic's CLI coding agent |
| Codex | One word, capitalized | OpenAI's coding agent |
| Anthropic | Capitalized | Company name |
| OpenAI | CamelCase | Company name |
| GitHub | CamelCase | Platform name |
| Git | Capitalized | Version control system |
| CLAUDE.md | All caps for CLAUDE, .md lowercase | Project documentation file |
| AGENTS.md | All caps for AGENTS, .md lowercase | Cross-tool agent documentation standard |

## Technical Terms

> Domain-specific terminology

| Term | Definition | First Use |
|------|------------|-----------|
| token | Unit of text processed by language models; roughly 4 characters in English | Module 3 |
| context pollution | Degradation of agent performance due to irrelevant information in conversation | Module 4 |
| conversation reset | Starting a new session to clear accumulated context | Module 4 |
| worktree | Git feature allowing multiple working directories from single repository | Module 6 |
| MCP server | External service that extends agent capabilities via Model Context Protocol | Module 10 |
| skill | Pre-defined agent capability that can be invoked for specific tasks | Module 11 |
| confabulation | Agent generating plausible but incorrect information | Module 5 |

## Numbers and Units

**Numbers:**
- Spell out: one through nine
- Use numerals: 10 and above
- Exceptions: Always use numerals for technical measurements (tokens, lines of code, percentages)

**Units:**
- tokens (not "tokens of context")
- lines (not "lines of code" repeatedly - use "lines" after establishing context)
- Abbreviate units with numerals: 100k tokens, 500 lines

## Dates and Times

**Date format:** January 1, 2025 (in prose); 2025-01-01 (in code/config)
**Time format:** 3:00 PM (prose); 15:00 (technical contexts)
**Ranges:** 2020–2025 (en dash, no spaces)

## Tool-Specific Terminology

### Claude Code

| Term | Usage |
|------|-------|
| session | A continuous interaction from start to /reset or exit |
| conversation | The dialogue within a session |
| project context | Files and configuration Claude Code reads automatically |
| /command | Slash commands (note the leading slash) |

### Codex

| Term | Usage |
|------|-------|
| task | A unit of work assigned to Codex |
| sandbox | Isolated execution environment |
| agent loop | Codex's iterative processing cycle |

---

## Adding New Terms

When you encounter a term that needs consistent handling:

1. Add it to the appropriate section above
2. Note where it was first used
3. Update editorial_plan.md to review existing uses for consistency
