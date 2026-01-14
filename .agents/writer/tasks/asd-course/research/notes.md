# Research Notes - Agentic Software Development Course

> Key facts, findings, and information gathered for this project.
> All claims in the content should be traceable to sources here.

## Important: Original Content vs. Research

**"Agentic Software Development" (ASD) is a term we are coining.** Do not search for it - we are defining it. The conceptual framework and methodology are original content.

**Research these (external sources exist):**
- Claude Code, Codex, MCP (tool documentation)
- Git worktrees, context windows (technical concepts)
- Vibe coding, AI-assisted development (competing/related terms)

**Do not research these (we define them):**
- "Agentic Software Development" definition
- "ASD methodology" or "ASD best practices"
- The course's conceptual framework

## Key Facts

> Core facts that will be used throughout

### Claude Code

- CLI-based coding agent from Anthropic
- Runs in terminal, works with any editor
- Supports Model Context Protocol (MCP) for extensibility
- Uses Claude models (Sonnet, Opus)
- Project configuration via CLAUDE.md files
- Supports slash commands for common operations
- Can read, write, and execute code
- Maintains conversation context across turns

### Codex

- OpenAI's coding agent (CLI-based)
- Sandboxed execution environment
- Task-based workflow model
- Supports autonomous multi-step operations
- Integrated with OpenAI API infrastructure

### Context Windows

- Modern LLMs support 100k-200k+ token context windows
- Practical limits differ from theoretical limits
- Context quality degrades with very long contexts
- Token ≈ 4 characters in English (rough approximation)
- Code tends to be more token-efficient than prose

### Git Worktrees

- Git feature available since Git 2.5 (July 2015)
- Allow multiple working directories from single repository
- Each worktree can be on different branch
- Ideal for parallel development tasks
- Share .git directory to save space

### Model Context Protocol (MCP)

- Open protocol for extending LLM capabilities
- Enables agents to access external data sources
- Server-client architecture
- Growing ecosystem of available servers
- Security considerations for server permissions

## Statistics and Data

> Numbers that need to be cited

| Statistic | Value | Source | Date | Used In |
|-----------|-------|--------|------|---------|
| Claude context window | 200k tokens | Anthropic documentation | 2024 | Module 3, 4 |
| Token approximation | ~4 chars/token | Industry standard | - | Module 3 |
| Git worktree release | Git 2.5 | Git documentation | July 2015 | Module 6 |

## Quotes

> Direct quotes to potentially use

*No quotes collected yet - research to gather practitioner insights*

## Background Information

> Context that informs writing but may not be directly cited

### The Evolution of AI Coding Tools

**The Six-Level Framework** (source: [EclipseSource AI Coding Spectrum](https://eclipsesource.com/blogs/2025/06/26/ai-coding-spectrum-levels-of-assistance/)):
1. **Traditional Autocomplete** - Classic IDE autocomplete and Language Servers (static)
2. **Block-Level Completion** - Completes entire lines or code blocks (functions, loops)
3. **AI-Enhanced Code Completion** - Context-aware suggestions across files (Copilot-style)
4. **Chat-Based Assistance** - Conversational code help, explanations, generation (ChatGPT, Claude)
5. **Agent Mode (Supervised)** - Can run tests, apply changes, compile, iterate on tasks autonomously with human oversight
6. **Fully Autonomous Development** - Plans and completes tasks end-to-end with minimal human intervention

**Key differentiator for agentic tools:** ability to read codebase, execute commands, iterate on solutions, make multi-file changes, run tests, and work asynchronously.

**The Three Waves of AI Coding Evolution** (source: [Medium - From Autocomplete to Autonomy](https://medium.com/@Pawel.Sierszen/from-autocomplete-to-autonomy-a-2028-forecast-for-ai-led-coding-e8cf3c37ca8f)):
- **Wave 1 (2021-2023):** Copilot-style autocomplete; 30-50% productivity boost
- **Wave 2 (2024-2025):** Chat-based pair programmers with full file context; 2-4x speed
- **Wave 3 (2025-2030):** Autonomous AI agents that own repositories and ship production code; 10x+ leverage

**Developer Adoption Statistics:**
- By end of 2025, roughly 85% of developers regularly use AI tools for coding (source: [Faros AI](https://www.faros.ai/blog/best-ai-coding-agents-2026))
- According to 2025 Stack Overflow Survey, 78% of developers use or plan to use AI tools, and 23% employ AI agents at least weekly (source: [RedMonk](https://redmonk.com/kholterhoff/2025/12/22/10-things-developers-want-from-their-agentic-ides-in-2025/))

---

### Detailed Tool Timeline

#### Generation 1: Early Autocomplete (2017-2020)

**Tabnine/Codota (2017-2019)**
- Founded as Codota in 2013 by Dror Weiss and Eran Yahav in Tel Aviv (source: [Wikipedia](https://en.wikipedia.org/wiki/Tabnine))
- TabNine product created in 2018 by Jacob Jackson at University of Waterloo (source: [BetaKit](https://betakit.com/waterloo-startup-tabnine-acquired-by-israeli-startup-codota/))
- In 2019, Codota acquired TabNine and adopted its LLM-based approach
- Rebranded to Tabnine in May 2021
- First major AI code completion tool - predates GitHub Copilot by ~4 years
- Current status: 1 million+ developers, privacy-first positioning, enterprise focus

#### Generation 2: AI-Powered Code Completion (2021-2022)

**GitHub Copilot (2021-2022)**
- Technical preview launched June 2021, powered by OpenAI Codex (source: [Wikipedia](https://en.wikipedia.org/wiki/GitHub_Copilot))
- JetBrains plugin released October 2021
- Generally available June 2022 for VS Code
- November 2023: Updated to GPT-4 model
- 2024: Added model choice (Gemini, Claude options)
- Current status: 5 million+ users, ~40% market share (source: [TL Consulting](https://tlconsulting.com.au/blogs/the-evolution-of-github-copilot-from-code-suggestions-to-ai-pair-programming/))

**Amazon CodeWhisperer (2022-2023)**
- Preview launched 2022 with Python, Java, JavaScript support (source: [AWS Blog](https://aws.amazon.com/blogs/aws/amazon-codewhisperer-offers-new-ai-powered-code-remediation-iac-support-and-integration-with-visual-studio/))
- Generally available April 2023 with 15+ language support
- November 2023: Added IaC support (CloudFormation, CDK, Terraform)
- Now folded into Amazon Q Developer

**Replit Ghostwriter (2022)**
- Code generation feature launched June 2022 (source: [Replit Blog](https://blog.replit.com/ai))
- Full Ghostwriter launched October 31, 2022
- Preceded Copilot's general availability
- Built on Salesforce's CodeGen model
- Rebranded to "Replit AI" October 2023

#### Generation 3: Chat-Based Coding Assistance (2022-2023)

**ChatGPT for Coding (November 2022)**
- ChatGPT launched November 30, 2022
- Quickly adopted by developers for code generation, debugging, explanations
- Differs from Copilot: conversational vs. inline suggestions
- Limitations: no codebase awareness, no execution capability
- Use cases: boilerplate generation, debugging help, learning new languages, test generation

**Copilot Chat (2023)**
- Copilot Chat updated to GPT-4 November 2023 (source: [GitHub Blog](https://github.blog/ai-and-ml/github-copilot/under-the-hood-exploring-the-ai-models-powering-github-copilot/))
- Added conversational interface within IDE
- Could discuss code but not execute or make autonomous changes

#### Generation 4: Agentic Coding Tools (2024-2025)

**Cursor (2023-2025)**
- Fork of VS Code, first released 2023 (source: [Cursor Changelog](https://cursor.com/changelog))
- Features "autonomy slider" - from Tab completion to full agent mode
- Cursor 2.0 released October 2025 with Composer model
- Can run up to 8 agents in parallel using Git worktrees (source: [Cursor Docs](https://cursor.com/docs/agent/modes))
- Background agents with notifications for long tasks
- Most broadly adopted AI coding tool among individual developers

**Claude Code (2024-2025)**
- CLI-based agentic coding tool from Anthropic (source: [Anthropic GitHub](https://github.com/anthropics/claude-code))
- Started as internal side project, released publicly
- Lives in terminal, understands codebase, executes commands
- Added checkpoints (rollback feature), VS Code extension
- Slack integration in beta December 2025
- $1 billion run-rate revenue as of December 2025 (source: [Simon Willison](https://simonwillison.net/2025/Dec/31/the-year-in-llms/))
- Claude Agent SDK released for developers to build on

**OpenAI Codex CLI (2025)**
- Launched April 16, 2025 as open-source CLI tool (source: [OpenAI](https://openai.com/index/introducing-codex/))
- Rebuilt in Rust for performance
- Full-screen terminal UI for conversational workflow
- Cloud-based Codex agent also available for async PR creation
- Includes code review by separate agent before commits
- MCP support for third-party tool integration

**GitHub Copilot Agent Mode (2025)**
- Two modes: Agent Mode (synchronous, in-editor) and Coding Agent (asynchronous, cloud-based)
- Coding Agent: assign issues, creates PRs autonomously (source: [GitHub Blog](https://github.blog/developer-skills/github/less-todo-more-done-the-difference-between-coding-agent-and-agent-mode-in-github-copilot/))
- Spins up secure cloud workspace via GitHub Actions
- Plans, edits, runs tests/linters, opens PR for review

**Windsurf (2024-2025)**
- AI-powered IDE, fork of VS Code
- Agent mode called "Cascade"
- Multi-line autocomplete, jump prediction

**Cline (Open Source)**
- Open-source autonomous coding assistant for VS Code (source: [Tembo](https://www.tembo.io/blog/cline-vs-copilot))
- Dual "Plan" and "Act" modes
- Can execute terminal commands, create files, run tests
- User approval required at each step
- Allows model choice, cost/quality tuning

---

### What Makes Agentic Tools Different

**Key Capabilities That Define "Agentic"** (source: [Amplifilabs](https://www.amplifilabs.com/post/agentic-ai-coding-assistants-in-2025-which-ones-should-you-try)):
1. **Task Breakdown:** Can decompose high-level requests ("Add a login system") into subtasks (models, routes, UI)
2. **Cross-File Context:** Modify multiple files consistently while understanding relationships
3. **Execute and Verify:** Run tests, check logs, iterate on errors autonomously
4. **Tool Integration:** Work with git, CI/CD, issue trackers, databases
5. **Adaptive Interaction:** Chat, code review, or fully autonomous modes

**The Shift from Assistant to Agent:**
- "In 2023, developers wanted better autocomplete. In 2024, they wanted multi-file editing. In 2025, they delegate entire workflows to agents." (source: [Faros AI](https://www.faros.ai/blog/best-ai-coding-agents-2026))
- "Agentic IDEs represent a move from passive suggestion to autonomous execution." (source: [RedMonk](https://redmonk.com/kholterhoff/2025/12/22/10-things-developers-want-from-their-agentic-ides-in-2025/))

**Distinguishing Feature: Loop Ownership**
- Competitive battleground moving from "best autocomplete" to "best software engineer loop"
- Full loop = editing, testing, review, deployment, security across entire repository
- Traditional tools assist with steps; agentic tools own the loop

### Enterprise Adoption Concerns

Common enterprise concerns with AI coding tools:
- Data security: What code/data leaves the organization?
- IP ownership: Who owns AI-generated code?
- Quality control: How to maintain code standards?
- Compliance: Meeting regulatory requirements
- Skill development: Concern about developer skill atrophy
- Attribution: How to credit AI contributions in code review

### The "Vibe Coding" Phenomenon

Term emerged in developer community circa 2023-2024. Describes intuitive, flow-state coding with AI assistance. Often criticized as:
- Underselling the skill required
- Implying lack of rigor
- Missing the structured nature of effective AI collaboration

Course reframes this as "Agentic Software Development" to emphasize:
- Deliberate skill development
- Structured methodology
- Professional applicability

## Expert Sources

> People/organizations whose expertise we're drawing on

| Source | Expertise | Works Referenced |
|--------|-----------|------------------|
| Anthropic | Claude Code documentation | Official docs, API reference |
| OpenAI | Codex documentation | Official docs |
| Git Project | Git worktree feature | Official Git documentation |

## Fact-Checking Notes

> Verification status of key claims

| Claim | Status | Source | Notes |
|-------|--------|--------|-------|
| Claude Code supports MCP | ? Needs verification | Anthropic docs | Verify current feature set |
| Codex runs in sandbox | ? Needs verification | OpenAI docs | Verify architecture details |
| Context windows degrade at high utilization | ? Needs verification | Research papers | Find empirical studies |

## To Research

> Questions that still need answers

### Tool-Specific Research
- [ ] Current Claude Code command reference and features
- [ ] Current Codex CLI capabilities and workflow
- [ ] MCP server ecosystem - what servers are available?
- [ ] Tool version requirements and compatibility

### Technical Concepts
- [ ] Best practices for CLAUDE.md file structure
- [ ] agents.md conventions (if different from CLAUDE.md)
- [ ] Context window behavior at scale - empirical data
- [ ] Git worktree performance characteristics

### Enterprise Considerations
- [ ] SOC 2 compliance patterns for AI coding tools
- [ ] GDPR implications for code sent to AI services
- [ ] Common enterprise policies for AI tool adoption
- [ ] Code ownership legal precedents

### Exercise Repositories
- [ ] Identify 12 suitable open source GitHub repositories
- [ ] Verify each repo is:
  - Medium complexity (not Chrome-scale)
  - Actively maintained
  - Has clear contribution guidelines
  - Has existing issues or features to work on
  - Language-diverse across the 12 selections

---

## Live Research Log (APPEND ONLY)

> Add new findings here as one-liners. Do not edit above sections.
> Format: `- [DATE] FINDING (source: URL)`

<!-- Append new research findings below this line -->
- [2026-01] Claude Code installation: `curl -fsSL https://claude.ai/install.sh | bash` or npm (source: https://code.claude.com/docs/en/setup)
- [2026-01] Claude Code requires Node.js 18+; uses CLAUDE.md for project context (source: https://code.claude.com/docs/en/overview)
- [2026-01] Claude Code slash commands: /help, /clear, /status, /compact, /model, /memory, /permissions (source: https://code.claude.com/docs/en/slash-commands)
- [2026-01] Codex CLI v0.80.0 rebuilt in Rust; requires Node.js 22+ for npm install (source: https://github.com/openai/codex)
- [2026-01] Codex installation: `npm install -g @openai/codex` or `brew install codex` (source: https://developers.openai.com/codex/cli/)
- [2026-01] Codex sandbox modes: read-only, workspace-write, danger-full-access (source: https://developers.openai.com/codex/security/)
- [2026-01] Codex approval policies: untrusted, on-failure, on-request, never (source: https://developers.openai.com/codex/config-basic/)
- [2026-01] "Vibe coding" coined by Andrej Karpathy Feb 2025; Collins Word of the Year 2025 (source: https://en.wikipedia.org/wiki/Vibe_coding)
- [2026-01] Simon Willison distinguishes vibe coding from AI-assisted engineering: review/test/understand = not vibe coding (source: https://simonwillison.net/2025/Mar/19/vibe-coding/)
- [2026-01] METR study (July 2025): experienced devs using AI took 19% longer on complex tasks (source: https://stackoverflow.blog/2025/12/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here/)
- [2026-01] Claude Code context: 200k tokens; Codex context: ~192k tokens (source: tool comparison articles)
- [2026-01] Codex config file: `~/.codex/config.toml`; supports profiles via `[profiles.name]` sections (source: developers.openai.com/codex/config-reference/)
- [2026-01] Codex `--full-auto` flag = workspace-write sandbox + on-request approval (source: developers.openai.com/codex/cli/reference/)
- [2026-01] CVE-2025-61260: MCP config injection vuln patched in Codex v0.23.0 (Aug 2025) (source: Check Point Research)
- [2026-01] AI CODING EVOLUTION RESEARCH - Tool timeline from autocomplete to agents:
- [2026-01] Tabnine/Codota founded 2013, TabNine product 2018, predates Copilot by 4 years (source: https://en.wikipedia.org/wiki/Tabnine)
- [2026-01] GitHub Copilot: preview June 2021, GA June 2022, GPT-4 Nov 2023, 5M+ users (source: https://en.wikipedia.org/wiki/GitHub_Copilot)
- [2026-01] Amazon CodeWhisperer: preview 2022, GA April 2023, now Amazon Q Developer (source: https://aws.amazon.com/blogs/aws/amazon-codewhisperer-offers-new-ai-powered-code-remediation-iac-support-and-integration-with-visual-studio/)
- [2026-01] Replit Ghostwriter: launched Oct 31 2022, rebranded "Replit AI" Oct 2023 (source: https://blog.replit.com/ai)
- [2026-01] ChatGPT launched Nov 30 2022, quickly adopted for coding (conversational vs inline)
- [2026-01] Cursor: VS Code fork, first released 2023, Cursor 2.0 Oct 2025, up to 8 parallel agents (source: https://cursor.com/changelog)
- [2026-01] Claude Code: CLI agent, $1B run-rate revenue Dec 2025, Claude Agent SDK released (source: https://simonwillison.net/2025/Dec/31/the-year-in-llms/)
- [2026-01] OpenAI Codex CLI: launched April 16 2025, open-source, rebuilt in Rust (source: https://openai.com/index/introducing-codex/)
- [2026-01] GitHub Copilot Agent Mode 2025: sync (in-editor) vs async (cloud PR creation) (source: https://github.blog/developer-skills/github/less-todo-more-done-the-difference-between-coding-agent-and-agent-mode-in-github-copilot/)
- [2026-01] Six levels of AI coding assistance framework (source: https://eclipsesource.com/blogs/2025/06/26/ai-coding-spectrum-levels-of-assistance/)
- [2026-01] Three waves: Wave 1 (2021-23) 30-50% boost, Wave 2 (2024-25) 2-4x, Wave 3 (2025-30) 10x+ (source: https://medium.com/@Pawel.Sierszen/from-autocomplete-to-autonomy-a-2028-forecast-for-ai-led-coding-e8cf3c37ca8f)
- [2026-01] 85% of developers use AI tools by end 2025; 23% use agents weekly (sources: Faros AI, RedMonk)
- [2026-01] Agentic differentiators: task breakdown, cross-file context, execute/verify, tool integration, adaptive modes (source: https://www.amplifilabs.com/post/agentic-ai-coding-assistants-in-2025-which-ones-should-you-try)
- [2026-01] Claude Code 2.1.1 current (Jan 2026); 90% of code written by Claude Code itself (source: Pragmatic Engineer)
- [2026-01] Claude Code tools: Read, Write, Edit, Bash, Glob, Grep, WebFetch, WebSearch, NotebookEdit, AgentTool (source: gist.github.com/wong2)
- [2026-01] MCP donated to Agentic AI Foundation (Linux Foundation) Dec 2025; 97M+ monthly SDK downloads (source: Anthropic)
- [2026-01] MODULE 2 PLANNING - Agent Mental Model research:
- [2026-01] Claude Code tools: Glob (pattern matching), Grep (ripgrep-based), Read (2k lines), LS, Bash (source: gist.github.com/wong2)
- [2026-01] Claude Code Explore sub-agent: read-only, uses Glob/Grep/Read only, three thoroughness levels (source: code.claude.com/docs/en/sub-agents)
- [2026-01] "Lost in the middle" effect: 15-20% accuracy drop for info in middle vs beginning/end of context (source: factory.ai/news/context-window-problem)
- [2026-01] Anthropic triggers auto-compact at 75% because MORE context degrades performance (source: dev.to/xhack/the-2m-token-trap)
- [2026-01] Codex reads entire working directory upfront; `.git/` stays read-only even in workspace-write mode (source: developers.openai.com/codex/security/)
- [2026-01] CLAUDE.md instruction limit: ~150-200 for frontier LLMs; Claude Code system prompt already uses ~50 (source: humanlayer.dev/blog/writing-a-good-claude-md)
- [2026-01] CLAUDE.md hierarchy: Enterprise (non-overridable) > Project > User > Local (source: code.claude.com/docs/en/settings)
- [2026-01] CLAUDE.md import syntax: `@path/to/file.md` for external file includes (source: github.com/anthropics/claude-code/issues/990)
- [2026-01] AGENTS.md standard: 60k+ repos, 20+ tools, stewarded by Linux Foundation's Agentic AI Foundation (source: agents.md)
- [2026-01] Codex AGENTS.md discovery: walks from root to CWD; global override via ~/.codex/AGENTS.override.md (source: developers.openai.com/codex/config-reference/)
- [2026-01] Claude Code session commands: `claude -c` (continue), `claude -r <id>` (resume), `/clear`, `/compact` (source: stevekinney.com)
- [2026-01] Plan Mode: Shift+Tab cycles Normal→Auto-Accept→Plan; or `--permission-mode plan` start flag (source: claudelog.com)
- [2026-01] Boris Cherny: Plan Mode first, 5 parallel sessions, Opus 4.5 for everything, 259 PRs in 30 days all AI-written (source: venturebeat.com)
- [2026-01] Boris Cherny: "Give Claude a way to verify its work... 2-3x quality improvement" (source: mckayjohns.substack.com)
- [2026-01] Context: Claude 200k (500k Enterprise, 1M beta Sonnet only); Codex ~192k tokens (source: platform.claude.com/docs)
- [2026-01] Session limit: 5 hours active; `cleanupPeriodDays` setting controls inactive session retention (source: docs.claude.com)

## Traditional IDE vs AI Agent Workflow Comparison Research

### Concrete Workflow Differences

**Traditional IDE Workflow:**
- Developer organizes work, determines sequence of steps, confirms each result
- Autocomplete and inline suggestions speed up code writing
- Chat-in-editor for explanations, refactors, or debugging assistance
- Request-response interaction model where AI waits for prompts
- Manual execution of code changes, terminal commands, and tests
- Full developer control over sequencing, decisions, and validation
- Source: [Flatlogic Blog](https://flatlogic.com/blog/ai-agents-vs-traditional-development-tools/)

**AI Agent Workflow:**
- Agentic IDEs handle tasks autonomously: planning workflows, executing changes across files, running terminal commands, verifying work
- Developers delegate entire coding tasks (adding features, fixing bugs, extending tests, documentation)
- Multi-agent systems: one agent generates code, another reviews, a third documents, a fourth ensures tests
- Developers work in "orchestration" mode rather than "typing every line" mode
- Agent handles version control bureaucracy (git commands, commit messages, PRs)
- Sources: [Grow-Fast](https://www.grow-fast.co.uk/blog/cursor-ai-development-teams-shipping-3x-faster-october-2025), [Qodo](https://www.qodo.ai/)

### Boris Cherny's Claude Code Workflow (8-Step Process)

Creator of Claude Code revealed his workflow emphasizing:
1. **Plan Mode First:** "If my goal is to write a Pull Request, I will use Plan mode, and go back and forth with Claude until I like its plan. From there, I switch into auto-accept edits mode and Claude can usually 1-shot it. A good plan is really important!"
2. **Parallel Sessions:** Runs 5 Claude Code sessions in terminal numbered 1-5, plus 5-10 more on claude.ai/code
3. **CLAUDE.md for Shared Knowledge:** "Anytime we see Claude do something incorrectly we add it to the CLAUDE.md, so Claude knows not to do it next time"
4. **Slash Commands:** Uses /commit-push-pr dozens of times daily
5. **Model Choice:** Uses Opus 4.5 with thinking for everything - "even though it's bigger & slower than Sonnet, since you have to steer it less... it is almost always faster"
6. **Verification Loop:** "Give Claude a way to verify its work. If Claude has that feedback loop, it will 2-3x the quality of the final result"
7. **Self-Testing:** "Claude tests every single change I land to claude.ai/code using the Claude Chrome extension. It opens a browser, tests the UI, and iterates until the code works"
- Sources: [VentureBeat](https://venturebeat.com/technology/the-creator-of-claude-code-just-revealed-his-workflow-and-developers-are), [Geeky Gadgets](https://www.geeky-gadgets.com/claude-code-creator-dev-method/), [InfoQ](https://www.infoq.com/news/2026/01/claude-code-creator-workflow/)

### What Developers Delegate to Agents

**Tasks commonly delegated:**
- Adding features, fixing bugs, extending tests, improving documentation
- "Repetitive or boring" tasks - Anthropic survey found 44% of Claude-assisted work was tasks engineers wouldn't have enjoyed
- Background tasks like bug fixes, refactors, or test coverage
- Version control operations (commits, PRs, branch management)
- Queuing multiple tasks to run overnight, returning to review completed PRs
- Well-described, straightforward tasks
- Sources: [GitHub Blog - Octoverse](https://github.blog/news-insights/octoverse/the-new-identity-of-a-developer-what-changes-and-what-doesnt-in-the-ai-era/), [arXiv - Professional Developers Study](https://arxiv.org/abs/2512.14012)

**Tasks developers keep for themselves:**
- Architecture and system design (boundaries, patterns, data flow, component interactions)
- Software design decisions
- Quality judgment and code review verification
- Complex tasks requiring deep domain knowledge
- Problem framing, breaking work into meaningful units
- Setting success criteria and constraints
- Professional developers "do not vibe code—they carefully control agents through planning and supervision"
- Source: [arXiv - Professional Developers Study](https://arxiv.org/abs/2512.14012)

### How Code Review, Testing, and Debugging Change

**Code Review:**
- AI speeds up code reviews by up to 30% through automated error detection
- Copilot Chat auto-reviewed over 8 million PRs by April 2025
- AI reviewers catch bugs and provide feedback at "machine speed"
- Tools like Bugbot (Cursor), Diamond (Graphite), CodeRabbit provide automated review
- Challenge: "Teams are writing code faster than they can review it"
- Sources: [DevTools Academy](https://www.devtoolsacademy.com/blog/state-of-ai-code-review-tools-2025/), [Index.dev](https://www.index.dev/blog/ai-coding-assistants-roi-productivity)

**Testing:**
- Developers instruct agents to run test suite after implementing tasks and debug failures
- "Tight feedback loop (write code → run tests → fix) is something AI excels at as long as tests exist"
- Small companies report up to 50% faster test generation and debugging
- Those who get most out of coding agents have strong testing practices
- Sources: [Addy Osmani - LLM Workflow](https://medium.com/@addyosmani/my-llm-coding-workflow-going-into-2026-52fe1681325e), [Second Talent](https://www.secondtalent.com/resources/ai-coding-assistant-statistics/)

**Debugging:**
- AI assistants help with debugging, but error propagation in agent systems can cascade unpredictably
- "One incorrect decision early in the reasoning chain can lead the agent down a rabbit hole of increasingly wrong conclusions"
- Traditional debugging (breakpoints, tracing, variable states) less helpful for AI reasoning bugs
- Source: [Flatlogic Blog](https://flatlogic.com/blog/ai-agents-vs-traditional-development-tools/)

### Time and Efficiency Comparisons

**Productivity gains reported:**
- 55.8% lower completion time on tasks (one study)
- 30-75% time savings on coding, testing, documentation
- GitHub Copilot: 126% more projects completed per week
- Teams shipping 3x faster (Cursor case studies)
- 26% more pull requests weekly (2024 randomized trial)
- 10-30% productivity improvements common in controlled studies
- 40% productivity increase reported for large project (Claude Code)
- Sources: [Dev.to - Claude Code Production](https://dev.to/dzianiskarviha/integrating-claude-code-into-production-workflows-lbn), [Grow-Fast](https://www.grow-fast.co.uk/blog/cursor-ai-development-teams-shipping-3x-faster-october-2025)

**Contrary findings (METR Study):**
- Experienced open-source developers took 19% LONGER when using AI tools
- Developers predicted 24% time savings, estimated 20% savings afterward, but actually got 19% slower
- Only 16.3% said AI made them more productive "to a great extent"
- 41.4% reported "little or no effect"
- Senior developers familiar with codebase saw "little or no measurable speed-up"
- Source: [METR Study](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)

**Key insights:**
- Junior/newer developers see largest productivity boost
- AI speeds up code drafts but "only shortens delivery when reviews, CI/CD, and QA move at the same pace"
- #1 frustration (66% of devs): AI solutions "almost right, but not quite" leading to time-consuming debugging
- Developers spend only 16% of time coding; 50% lose 10+ hours/week to non-coding tasks
- Sources: [Atlassian](https://www.atlassian.com/blog/developer/developer-experience-report-2025), [Cerbos](https://www.cerbos.dev/blog/productivity-paradox-of-ai-coding-assistants)

### Key Statistics

| Metric | Value | Source |
|--------|-------|--------|
| Developers using AI tools regularly | 85% | JetBrains State of Developer Ecosystem 2025 |
| Developers using AI assistant daily/weekly | 82% | Second Talent |
| Code that is AI-generated/assisted | 41% | Industry surveys 2025 |
| GitHub Copilot users | 20 million | GitHub (July 2025) |
| Fortune 100 companies using Copilot | 90% | Microsoft |
| Copilot Chat PRs auto-reviewed | 8+ million | GitHub (April 2025) |
| Coding agent merged PRs | 1 million+ | GitHub (within first 5 months) |
| PR time reduction (Accenture study) | 75% (9.6 to 2.4 days) | Second Talent |
| Code review speed improvement | 15% faster | GitHub |
| AI coding tools market size | $7.37 billion | 2025 |
| Copilot market share | 42% | Industry analysis |

### The Developer Role Shift

**From "coder" to "orchestrator":**
- "In 2023, developers wanted better autocomplete. In 2024, they wanted multi-file editing. In 2025, they delegate entire workflows to agents"
- "Developers who thrive are those who transition from 'writing every line' to 'orchestrating autonomous systems that write code'"
- "The skills that matter are shifting toward architecture, system design, prompt engineering, and quality judgment"
- Classic software engineering discipline (design before coding, write tests, use version control) becomes MORE important when AI writes half your code
- Source: [GitHub Blog - Octoverse](https://github.blog/news-insights/octoverse/the-new-identity-of-a-developer-what-changes-and-what-doesnt-in-the-ai-era/)

### OpenAI Codex Workflow at DevDay 2025

- Developers ran 3-4 completely independent tasks simultaneously
- Quick context switching: short problem descriptions, fire off task, immediately switch to next
- "Let me just send off one more Codex task" before leaving desk
- One developer had seven terminals with Codex CLI each working on separate game implementations
- Evolution: "Codex moved beyond being just a coding model and became a Software Engineer teammate"
- Source: [OpenAI DevDay Blog](https://developers.openai.com/blog/codex-at-devday/)

### Current Limitations (2025)

- "Fully hands-off coding is not reliable in 2025. It's still a human-in-the-loop game"
- "Despite all the talk of 'agentic AI'... the typical dev just has a smarter autocomplete that occasionally writes a function for them"
- Agents need strong testing practices to be effective
- Agents suitable for well-described tasks, not complex ones
- Sources: [Addy Osmani](https://addyo.substack.com/p/the-reality-of-ai-assisted-software), [MIT Technology Review](https://www.technologyreview.com/2025/12/15/1128352/rise-of-ai-coding-developers-2026/)

### Claude Code Authentication (Jan 2026 Research)

- API key (`ANTHROPIC_API_KEY`) takes priority over subscription login - if both set, API is used (source: Claude support docs)
- `/status` command shows current auth method and usage
- `/init` command bootstraps starter CLAUDE.md file
- CLAUDE.md file hierarchy: enterprise policy > project > project rules > user > project local (source: code.claude.com/docs/en/memory)
- Settings files: `~/.claude/settings.json` (global), `.claude/settings.json` (project), `.claude/settings.local.json` (local override)
- Model aliases: `sonnet`, `opus`, `haiku`, `sonnet[1m]` (1M context), `opusplan` (hybrid Opus+Sonnet)

### Common First-Timer Mistakes (Jan 2026 Research)

- "Lost in the middle" effect: LLMs prioritize info at beginning/end of context; middle content overlooked (source: Liu et al. TACL, Goose blog)
- Claude Code auto-compacts at ~75-95% context utilization; after compaction agent "forgets" recent corrections (source: DoltHub)
- Context overload: giving agents MORE context can reduce accuracy from 87% to 54% (source: Medium/@999daza)
- Plan Mode: Shift+Tab twice to enter (Normal → Auto-Accept → Plan) (source: Claude Code docs)
- CLAUDE.md overstuffing: frontier LLMs follow ~150-200 instructions reliably; more causes degradation (source: Arize)
- AI-generated PRs contain 1.7x more issues than human PRs (10.83 vs 6.45 avg) (source: CodeRabbit report)
- 46% of developers don't check AI-generated code; 38% say reviewing it takes longer than human code (source: IT Pro)
- [2026-01] GitHub analysis of 2,500+ repos: average CLAUDE.md/AGENTS.md files are 485-535 words; 67.4% receive multiple commits (source: GitHub Blog)
- [2026-01] 75% of AGENTS.md files include testing instructions; 67-70% cover architecture/implementation details (source: GitHub Blog)
- [2026-01] Security/performance only 14.5% coverage in agent docs; UI/UX only 8.7% - major gap in non-functional requirements (source: arXiv)

## Module 2 Research: The Agent Mental Model - Conversation Patterns

### Session Management in Claude Code

**Starting Sessions:**
- Each session is assigned a unique identifier and stored locally
- When you start a new query, the SDK automatically creates a session and returns a session ID
- Source: [Claude Code Docs - Settings](https://code.claude.com/docs/en/settings)

**Continuing Sessions:**
- `claude -c` or `claude --continue` - Resume most recent conversation in current working directory
- Loads full context: messages, code changes, checkpoint history
- `claude -r "abc123"` or `claude --resume abc123` - Resume specific session by ID
- `claude --resume` without args shows interactive session picker; partial ID matches supported
- Source: [Steve Kinney - Session Management](https://stevekinney.com/courses/ai-development/claude-code-session-management)

**Resetting/Clearing Sessions:**
- `/clear` command resets current chat, wiping agent's short-term memory
- LLMs reprocess entire conversation history with every message - quickly consumes tokens
- Best practice: use `/clear` often, ideally whenever finishing a task
- Source: [ClaudeLog - Session Management](https://claudelog.com/faqs/what-is-continue-flag-in-claude-code/)

**Session Forking:**
- Creates a branch from existing conversation to explore alternatives without modifying original
- When resuming, can continue original or fork into new branch
- Use `forkSession` option (TypeScript) or `fork_session` (Python)
- Source: [Claude Docs - Sessions](https://docs.claude.com/en/api/agent-sdk/sessions)

**Rewinding Sessions:**
- `/rewind` command rolls back conversation history to undo changes
- Press Esc twice or type `/rewind` to open checkpoint menu
- Source: [Claude Code Docs](https://code.claude.com/docs/en/common-workflows)

**Session Limits:**
- Active sessions have 5-hour time limit to prevent excessive resource consumption
- After limit, start new session or resume previous
- `cleanupPeriodDays` setting controls how long inactive sessions retained
- Source: [Claude Docs - Sessions](https://docs.claude.com/en/api/agent-sdk/sessions)

### How Conversation Context Builds and Degrades

**Context Architecture:**
- Claude Code maintains ~190k-200k tokens of context
- As conversations grow, older content gets compacted or dropped
- Memory works in layers:
  - Layer 0: CLAUDE.md files - always present and accurate (literal instructions)
  - Layer 2: Conversation history - rolling window of recent messages
  - Layer 3: Current message - what you just said
- Source: [Rajiv Pant - How Claude Memory Works](https://rajiv.com/blog/2025/12/12/how-claude-memory-actually-works-and-why-claude-md-matters/)

**Performance Degradation:**
- Performance degrades substantially as models approach context limits
- Avoid using final 20% of context for complex tasks
- Quality notably declines for memory-intensive operations
- "That 'free' context space isn't wasted—it's where reasoning happens"
- Source: [Data Studios - Claude Context Window](https://www.datastudios.org/post/claude-context-window-token-limits-memory-policy-and-2025-rules)

**Auto-Compaction:**
- Triggers at ~95% capacity (or 64-75% in recent updates for earlier buffer)
- `/compact` manually summarizes conversation and preloads summary as new context
- Distinct from `/clear`: compact retains key info; clear wipes completely
- After compaction, agent "forgets" recent corrections
- Source: [Steve Kinney - Compaction](https://stevekinney.com/courses/ai-development/claude-code-compaction)

**Context Editing (API Feature):**
- `clear_tool_uses_20250919` strategy clears old tool results when context grows beyond threshold
- In 100-turn web search evaluation, context editing enabled completion of workflows that would otherwise fail, reducing tokens by 84%
- Source: [Claude Docs - Context Editing](https://platform.claude.com/docs/en/build-with-claude/context-editing)

### When to Provide Context vs Let Agents Explore

**Hybrid Approach is Best Practice:**
- Most effective agents retrieve some data up front for speed, then pursue autonomous exploration at discretion
- The decision boundary depends on the task
- Claude Code uses hybrid: CLAUDE.md files dropped in up front; glob/grep for just-in-time navigation
- Source: [Anthropic - Effective Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

**When to Provide Context Up Front:**
- Poor context (insufficient info) causes hallucinations, nonexistent APIs, incorrect configs
- When agents have relevant docs, code standards, live artifacts - they approach tasks with more autonomy
- Enables faster, more accurate code with fewer iterations
- Source: [DigitalOcean - Context Management](https://docs.digitalocean.com/products/gradient-ai-platform/concepts/context-management/)

**Benefits of Autonomous Exploration:**
- Progressive disclosure: agents incrementally discover relevant context
- Each interaction informs next decision: file sizes suggest complexity, naming conventions hint at purpose
- Agents assemble understanding layer by layer, maintaining only what's necessary
- Source: [Martin Fowler - Pushing AI Autonomy](https://martinfowler.com/articles/pushing-ai-autonomy.html)

**Trade-offs:**
- Runtime exploration slower than pre-computed data
- Requires thoughtful engineering for effective navigation heuristics
- Current agents have ~20% of context humans draw from
- Human-in-loop supervision still essential for complex tasks
- Source: [Runner - Context is the Bottleneck](https://runnercode.com/blog/context-is-the-bottleneck-for-coding-agents-now)

### Multi-Turn Conversation Best Practices

**Professional Developer Patterns (Research Study):**
- "Professional Software Developers Don't Vibe, They Control" (Dec 2025 study)
- Experienced developers keep conversational contexts short and clear
- Focus on individual small tasks
- Avoid waiting long
- Prompting remains "trial and error" - 13 survey participants mentioned mixing strategies as experience evolved
- Source: [arXiv - Professional Developers Study](https://arxiv.org/abs/2512.14012)

**Anthropic Best Practices:**
- Ask Claude to read relevant files/URLs, but tell it not to write code yet
- Use subagents early to verify details - preserves context without efficiency loss
- Test-driven development: write tests first, confirm they fail, then implement
- Use `/clear` frequently between tasks to reset context window
- Source: [Anthropic - Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices)

**When to Start Fresh:**
- When task is complete or at natural stopping point
- When context window fills with irrelevant history
- When model starts "forgetting" instructions, hallucinating, or reverting to bad patterns
- After long debugging sessions (history biases toward repeating mistakes)
- When topic switches
- Source: [Pete Hodgson - AI Coding Managing Context](https://blog.thepete.net/blog/2025/10/29/ai-coding-managing-context/)

**Session Transition Technique:**
- Ask LLM to summarize key points before clearing
- Copy important decisions, code snippets, requirements into fresh session
- Example prompt: "It's time to go home. Another engineer will pick up this task. Write a summary including all helpful information."
- Source: [Goose Blog - Context Windows](https://block.github.io/goose/blog/2025/08/18/understanding-context-windows/)

### Plan Mode vs Normal Mode

**Overview:**
- Three modes: edit mode, edit mode with auto-approval, plan mode
- Plan Mode is read-only research and planning phase - "architect mode"
- Claude can only observe, analyze, and plan - never execute
- Source: [ClaudeLog - Plan Mode](https://claudelog.com/faqs/what-is-plan-mode/)

**Accessing Plan Mode:**
- Shift+Tab cycles through permission modes
- Normal -> Auto-Accept -> Plan Mode
- Start new session in Plan Mode: `--permission-mode plan`
- Source: [Armin Ronacher - What is Plan Mode](https://lucumr.pocoo.org/2025/12/17/what-is-plan-mode/)

**When to Use Plan Mode:**
- Complex projects with ambiguous requirements
- Architectural decisions requiring clarification and review
- Multi-file changes with unclear dependencies
- Many users now use plan mode almost exclusively when starting new features
- Source: [Claude AI Chat - Plan Mode Guide](https://claude-ai.chat/blog/plan-mode-in-claude-code-when-to-use-it/)

**When to Skip Plan Mode:**
- One-file, one-step problems ("rename this variable", "add null check")
- When scope is clear and solution is obvious
- Source: [Cuong.io - Plan Mode Best Practices](https://cuong.io/blog/2025/07/15-claude-code-best-practices-plan-mode)

**Plan Mode Workflow:**
1. Claude creates plan.md with task breakdown, dependencies, execution order
2. You review and edit the plan
3. Toggle back to Edit mode (Shift+Tab)
4. Claude executes plan step by step
- Source: [AGI In Progress - Plan Mode](https://agiinprogress.substack.com/p/mastering-claude-code-plan-mode-the)

### Codex Task Delegation and Approval Workflows

**Approval Modes:**
- Three levels: read-only (explicit approvals), auto (workspace access, approvals outside), full access (read anywhere, network)
- Two control layers: Sandbox mode (what Codex CAN do) + Approval policy (when Codex MUST ask)
- Source: [OpenAI - Codex Security](https://developers.openai.com/codex/security/)

**Auto Mode Behavior:**
- `--full-auto`: read files, make edits, run commands in working directory automatically
- Still asks approval for: edits outside workspace, commands requiring network
- Source: [OpenAI - Codex Config Basic](https://developers.openai.com/codex/config-basic/)

**Enterprise Controls:**
- Requirements: admin-enforced constraints users cannot override
- Managed defaults: starting values users can change during session
- If user selects disallowed value, Codex rejects it
- Source: [OpenAI - Codex Enterprise](https://developers.openai.com/codex/enterprise/)

**Human-in-Loop Patterns:**
- Treat Codex suggestions like any PR: run verification, review diffs, document decisions
- Codex provides citations, terminal logs, test results with each task
- Use Codex as additional reviewer - not replacement for human reviews
- Source: [OpenAI - Codex Docs](https://developers.openai.com/codex/cloud/)

### Boris Cherny Workflow Insights (Claude Code Creator)

**Key Revelation:**
- 259 pull requests in 30 days - every line written by AI
- "Most people ask: 'How do I get better outputs from AI?' Boris asks: 'How do I build a system where AI reliably produces what I need?'"
- Source: [VentureBeat - Creator Workflow](https://venturebeat.com/technology/the-creator-of-claude-code-just-revealed-his-workflow-and-developers-are)

**Parallel Sessions:**
- Runs 5 Claude Code sessions in terminal numbered 1-5
- System notifications when session needs input
- Runs 5-10 more sessions on claude.ai/code
- Uses `--teleport` to switch between local and web
- Source: [InfoQ - Claude Code Creator Workflow](https://www.infoq.com/news/2026/01/claude-code-creator-workflow/)

**Model Choice:**
- Uses Opus 4.5 with thinking for everything
- "Even though it's bigger & slower than Sonnet, since you have to steer it less and it's better at tool use, it is almost always faster than using a smaller model"
- Source: [Medium - 13 Power Techniques](https://jinlow.medium.com/13-claude-code-power-techniques-insights-from-its-creator-ef4dddd3a9a1)

**CLAUDE.md for Memory:**
- Each Anthropic team maintains CLAUDE.md in git
- Documents mistakes (so Claude improves) and best practices (style, design, PR template)
- Uses @.claude tag on coworkers' PRs to add learnings
- Their CLAUDE.md is 2.5k tokens
- Source: [Slashdot - Creator Workflow](https://developers.slashdot.org/story/26/01/06/2239243/creator-of-claude-code-reveals-his-workflow)

**Plan Mode Usage:**
- "If my goal is to write a Pull Request, I will use Plan mode, and go back and forth with Claude until I like its plan"
- "From there, I switch into auto-accept edits mode and Claude can usually 1-shot it"
- "A good plan is really important!"
- Source: [Paddo.dev - How Boris Uses Claude Code](https://paddo.dev/blog/how-boris-uses-claude-code/)

**Verification is Key:**
- "Probably the most important thing to get great results: give Claude a way to verify its work"
- "If Claude has that feedback loop, it will 2-3x the quality of the final result"
- Source: [McKay Johns - Get Most Out of Claude Code](https://mckayjohns.substack.com/p/get-the-most-out-of-claude-code)

**Slash Commands:**
- Uses slash commands for every "inner loop" workflow done many times a day
- Commands checked into git in `.claude/commands/`
- Example: /commit-push-pr used dozens of times daily
- Source: [Twitter Thread - Boris Cherny](https://twitter-thread.com/t/2007179832300581177)

### Configuration Options

#### Claude Code Settings Hierarchy

**File Locations:**
- User settings: `~/.claude/settings.json` (applies to all projects)
- Project settings: `.claude/settings.json` (checked into source control, shared with team)
- Local overrides: `.claude/settings.local.json` (not checked in, personal preferences)
- Enterprise: `/Library/Application Support/ClaudeCode/managed-settings.json` (Mac)
- Source: [Claude Code Docs - Settings](https://code.claude.com/docs/en/settings)

**Permission Configuration Example:**
```json
{
  "permissions": {
    "allow": [
      "Bash(npm run lint)",
      "Bash(npm run test:*)",
      "Read(~/.zshrc)"
    ],
    "deny": [
      "Bash(curl:*)",
      "Read(./.env)",
      "Read(./.env.*)",
      "Read(./secrets/**)"
    ]
  }
}
```
- Source: [Claude Code Settings](https://code.claude.com/docs/en/settings)

**Permission Modes:**
- `default`: prompts for permission on first use
- `acceptEdits`: auto-accepts file edits for session
- `plan`: analyze files but cannot modify or execute
- `bypassPermissions`: auto-accepts all (DANGEROUS - can cause data loss)
- `disableBypassPermissionsMode: "disable"` prevents bypass mode
- Source: [Pete Freitag - Claude Code Permissions](https://www.petefreitag.com/blog/claude-code-permissions/)

**CLAUDE.md Hierarchy:**
- Global: `~/.claude/CLAUDE.md`
- Project: `./CLAUDE.md`
- Loaded hierarchically at startup
- Documents coding standards, architectural patterns, known pitfalls
- Source: [eesel.ai - Settings Guide](https://www.eesel.ai/blog/settings-json-claude-code)

**Hooks Configuration:**
- User-defined shell commands at lifecycle events
- Events: PreToolUse, PostToolUse, PermissionRequest, SessionEnd, Stop, SubagentStop
- PreToolUse can block actions (exit code 2)
- PostToolUse can auto-format files after edits
- Starting v2.0.10: PreToolUse can modify tool inputs before execution
- Source: [Claude Code Docs - Hooks](https://code.claude.com/docs/en/hooks-guide)

#### Codex Configuration

**AGENTS.md:**
- Simple, open format for guiding coding agents ("README for agents")
- Emerged from collaboration: OpenAI Codex, Amp, Jules (Google), Cursor, Factory
- Codex reads AGENTS.md before doing any work
- Source: [OpenAI - AGENTS.md Guide](https://developers.openai.com/codex/guides/agents-md/)

**File Discovery Precedence:**
1. Global: `~/.codex/AGENTS.override.md` or `AGENTS.md`
2. Project: walks from project root to CWD checking for AGENTS files
- Source: [AGENTS.md Spec](https://agents.md/)

**Config File:**
- Location: `~/.codex/config.toml`
- Supports profiles via `[profiles.name]` sections
- Enterprise: `requirements.toml` for admin-enforced constraints
- Source: [OpenAI - Codex Config Reference](https://developers.openai.com/codex/config-reference/)

**Security Settings:**
- Default: network access OFF, sandbox limits to workspace
- Recommended: `approval_policy = "on-request"`, `sandbox_mode = "workspace-write"`, `network_access = false`
- `--dangerously-bypass-approvals-and-sandbox` (--yolo): no approvals, no sandbox - only for hardened containers
- Source: [OpenAI - Codex Security](https://developers.openai.com/codex/security/)

### Conversation Patterns That Work

**Effective Prompt Patterns:**
- "Context + Instruction": provide context then clear instruction
- "Recipe": step-by-step task breakdown
- "Few-Shot Learning": provide examples of desired output
- Role-based prompting: "Act as a senior React developer and review my code"
- Source: [Substack - Prompt Engineering Playbook](https://addyo.substack.com/p/the-prompt-engineering-playbook-for)

**Iterative Refinement:**
- Start with high-level request for basic implementation
- Provide specific feedback on what needs improvement
- Ask for targeted enhancements rather than complete rewrites
- Source: [Machine Learning Mastery - AI Coding Roadmap](https://machinelearningmastery.com/the-roadmap-for-mastering-ai-assisted-coding-in-2025/)

**Effective Interaction Strategies:**
- Keep contexts short and clear
- Focus on individual small tasks
- Use subagents to verify details early (preserves main context)
- Clear context between unrelated tasks
- Source: [arXiv - Professional Developers Study](https://arxiv.org/abs/2512.14012)

**Security Note:**
- Iterative refinement may NOT improve security: one study showed vulnerabilities often persist/increase through iterations
- Source: [arXiv - Security Degradation Study](https://arxiv.org/html/2506.11022)

### Claude Code vs Codex Comparison

**Philosophy:**
- Claude Code: "measure twice, cut once" - thoroughness, explanations, reliability
- Codex: "move fast and iterate" - rapid experimentation, parallel workstreams
- Source: [Graphite - Claude Code vs Codex](https://graphite.com/guides/claude-code-vs-codex)

**Architecture:**
- Claude Code: Terminal-first, runs locally, privacy-focused (no cloud uploads)
- Codex: Multi-interface (cloud, CLI, IDE), both local and cloud execution
- Source: [Builder.io - Codex vs Claude Code](https://www.builder.io/blog/codex-vs-claude-code)

**Context Windows:**
- Claude: 200k tokens, extendable to 1M via API
- Codex: ~192k tokens
- Source: [Composio - Claude Code vs Codex](https://composio.dev/blog/claude-code-vs-openai-codex)

**Token Efficiency:**
- Codex: 72,579 tokens on complex TypeScript
- Claude Code: 234,772 tokens same task
- ~3x difference in consumption
- Source: [Northflank - Claude Code vs Codex](https://northflank.com/blog/claude-code-vs-openai-codex)

**Benchmark Performance:**
- HumanEval: Claude 92%, Codex 90.2%
- SWE-bench: Claude 70.3%, Codex (o1/o3-mini) ~49%
- Source: [Claude AI Dev - Comparison](https://claudeai.dev/blog/claude-code-vs-openai-codex-2025/)

**Working Style:**
- Claude: "senior developer" - thorough, educational, transparent, expensive
- Codex: "scripting-proficient intern" - fast, minimal, opaque, cheap
- Source: [Build.ms - Codex vs Claude Code Today](https://build.ms/2025/12/22/codex-vs-claude-code-today/)

### Subagents and Headless Mode

**When to Use Subagents:**
- Parallelization: spin up multiple subagents for different tasks simultaneously
- Context management: subagents use isolated context, return only relevant info
- Ideal for sifting through large amounts of info where most won't be useful
- Use early to verify details or investigate questions - preserves main context
- Source: [Anthropic - Building Agents](https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk)

**Built-in Subagents:**
- Explore: fast, read-only, for searching/analyzing codebases
- Plan: used in plan mode for research
- General-purpose: complex multi-step tasks requiring exploration + action
- Source: [Claude Code Docs - Subagents](https://code.claude.com/docs/en/sub-agents)

**Subagent Limitations:**
- Cannot spawn other subagents
- For nested delegation, use Skills or chain subagents from main conversation
- Source: [Medium Dev Blog - Subagents Guide](https://www.medianeth.dev/blog/claude-code-frameworks-subagents-2025)

**Headless Mode:**
- For non-interactive contexts: CI, pre-commit hooks, build scripts
- Use `-p` flag with prompt, `--output-format stream-json` for streaming
- Does not persist between sessions
- Use cases: issue triage, static analysis, subjective linting
- Source: [Claude Code Docs - Headless](https://code.claude.com/docs/en/common-workflows)

### Custom Slash Commands

**Setup:**
- Create `.claude/commands/` folder
- Add command as file with `.md` extension
- Write in natural language
- Use `$ARGUMENTS` for parameter passing
- Source: [Claude Code Docs - Slash Commands](https://code.claude.com/docs/en/slash-commands)

**Plugins (Advanced):**
- Install with single command
- Include: slash commands, agents, MCP servers, hooks
- Claude Command Suite: 148+ commands, 54 agents, Claude Code Skills
- Source: [Anthropic - Claude Code Plugins](https://www.anthropic.com/news/claude-code-plugins)

**Team Benefits:**
- Teams shipping 2-3x faster using systematic workflows
- Results: +62% fewer bugs, -58% time on code reviews, 0 merge conflicts
- Source: [GitHub - Claude Command Suite](https://github.com/qdhenry/Claude-Command-Suite)

### Key Technical Details to Get Right

**Claude Code:**
- Context: 200k tokens standard, 500k Enterprise, 1M beta (Sonnet 4/4.5 only)
- Auto-compact at 64-95% capacity (varies)
- Session time limit: 5 hours
- Settings hierarchy: managed > project > user > local
- Hooks: PreToolUse (can block), PostToolUse (can auto-format)
- Memory: CLAUDE.md files persist; conversation history rolls/compacts

**Codex:**
- Context: ~192k tokens
- Default: network OFF, sandbox to workspace
- Config: `~/.codex/config.toml`
- Enterprise: `requirements.toml` for constraints
- AGENTS.md read before every task
- Sandbox modes: read-only, workspace-write, danger-full-access
- Approval modes: on-request (recommended), never, on-failure

**Both Tools:**
- Err on side of less context than more
- Reset context when topic switches
- Use plan/research phase before coding
- Verification loops improve quality 2-3x
- Subagents/parallel sessions for complex work

## Exercise 1: Candidate GitHub Repositories for CLI Tool Practice

> Research completed 2026-01-11 for "Set up both tools and use each to add a simple feature to a small open source CLI tool"

### Selection Criteria Applied
- Small enough to understand quickly (not massive)
- Actively maintained (recent commits)
- Clear structure navigable by beginners
- Room for simple features (or good first issues)
- Common languages: JavaScript/TypeScript, Python, Go, or Rust
- Appropriate for 15-30 minute exercise

### Recommended Repositories

#### 1. piuccio/cowsay (JavaScript) - TOP RECOMMENDATION
- **URL:** https://github.com/piuccio/cowsay
- **Stars:** 1.3k | **Contributors:** 24 | **License:** MIT
- **Last Release:** v1.5.0 (May 2021) - stable but accepts PRs
- **Language:** JavaScript (98.5%)
- **Structure:** ~15 files including cli.js, index.js, /cows directory, /lib, /test

**Why it's good for this exercise:**
- Classic, fun utility everyone recognizes - low cognitive overhead
- Simple architecture: main module + CLI wrapper + cow art files
- Clear extension points: add new cow art, new modes, new CLI flags
- Beginner-friendly codebase - single purpose, well-documented
- No complex build system or dependencies to understand

**Simple feature ideas:**
- Add a new cow art file (just ASCII art)
- Add a --rainbow flag for colorized output
- Add --uppercase or --lowercase text transformation
- Support reading from stdin pipe

**Concerns:**
- Last release 2021, though repo is still responsive to issues/PRs
- May need to verify maintainer responsiveness

---

#### 2. sindresorhus/cli-spinners (JavaScript) - HIGHLY RECOMMENDED
- **URL:** https://github.com/sindresorhus/cli-spinners
- **Stars:** 2.7k | **Contributors:** 35+ | **License:** MIT
- **Last Commit:** September 2025 (v3.3.0) - actively maintained
- **Language:** JavaScript (100%)
- **Dependents:** 8.1 million projects use this

**Why it's good for this exercise:**
- Extremely focused codebase: essentially a JSON file of spinner definitions
- ~16 files total including examples and tests
- Adding a feature = adding to spinners.json + example
- Well-known maintainer (Sindre Sorhus) with clear contribution guidelines

**Simple feature ideas:**
- Add a new spinner animation (just JSON data)
- Add spinner preview script improvement
- Add category tags to spinners

**Concerns:**
- Almost TOO simple - the exercise might feel trivial
- Very specific purpose limits feature creativity

---

#### 3. tldr-pages/tldr-python-client (Python) - RECOMMENDED
- **URL:** https://github.com/tldr-pages/tldr-python-client
- **Stars:** 708 | **Contributors:** 57 | **License:** MIT
- **Last Commit:** January 2025 - actively maintained
- **Language:** Python (100%)
- **Total Commits:** 307

**Why it's good for this exercise:**
- Single main module (tldr.py) - easy to understand
- Uses Click/Typer patterns common in Python CLIs
- Real-world utility with clear purpose
- Good contributor base and clear guidelines
- Platform detection, caching, shell completion - real features to extend

**Simple feature ideas:**
- Add a --random flag to show random tldr page
- Add --stats to show cache statistics
- Improve output formatting option
- Add new language support

**Concerns:**
- Slightly more complex than cowsay (caching, network calls)
- 15-30 minutes might be tight for understanding + implementing

---

#### 4. khalidx/typescript-cli-starter (TypeScript) - TEMPLATE OPTION
- **URL:** https://github.com/khalidx/typescript-cli-starter
- **Stars:** 55 | **Contributors:** 2 | **License:** MIT
- **Language:** TypeScript (61.4%), JavaScript (38.6%)

**Why it's good for this exercise:**
- Explicitly designed as a learning/starter template
- Minimal files: ~7 in root, simple /src structure
- Pre-configured with Commander.js, TypeScript, testing
- "Zero-opinion" design - student adds their own features
- Can be used as base for students to build their own CLI

**Simple feature ideas:**
- Add a new command to the CLI
- Add input validation
- Add colorized output with chalk
- Add configuration file support

**Concerns:**
- Very low activity (2 contributors)
- Less "real world" feel than contributing to active project
- Students might feel they're just doing a tutorial

---

#### 5. pwaller/pyfiglet (Python) - ALTERNATIVE
- **URL:** https://github.com/pwaller/pyfiglet
- **Stars:** 1.5k | **Contributors:** 31 | **License:** MIT
- **Last Release:** v1.0.4 (August 2025) - actively maintained
- **Language:** Python (95.4%)
- **Dependents:** 45.3k projects

**Why it's good for this exercise:**
- Another fun, visual CLI tool (ASCII art text)
- Real project with significant user base
- Can add font files, CLI options, or output formats

**Simple feature ideas:**
- Add a new font file
- Add --list-fonts improvement
- Add output centering option
- Add gradient/color support

**Concerns:**
- Maintainers note codebase is "fragile and complex" in rendering logic
- Font rendering is non-trivial - stick to CLI wrapper features
- 45k dependents = higher stakes for changes

---

### Recommendation Summary

| Rank | Repository | Best For | Time Estimate |
|------|------------|----------|---------------|
| 1 | piuccio/cowsay | First-timers, fun factor | 15-20 min |
| 2 | cli-spinners | Data-focused exercise | 10-15 min |
| 3 | tldr-python-client | Python developers | 25-30 min |
| 4 | typescript-cli-starter | TypeScript learners | 20-25 min |
| 5 | pyfiglet | Python + ASCII art interest | 20-30 min |

### Exercise Design Considerations

**For cowsay (recommended default):**
1. Clone repo, explore structure (5 min)
2. Pick simple feature: new cow art OR new CLI flag
3. Implement with Claude Code (10 min)
4. Reset, implement same feature with Codex (10 min)
5. Compare experiences (5 min)

**Suggested exercise variants by skill level:**
- **Beginner:** Add new cow art file to cowsay
- **Intermediate:** Add --color flag to cowsay using chalk
- **Advanced:** Add caching feature to tldr-python-client

### Sources
- [GitHub - piuccio/cowsay](https://github.com/piuccio/cowsay)
- [GitHub - sindresorhus/cli-spinners](https://github.com/sindresorhus/cli-spinners)
- [GitHub - tldr-pages/tldr-python-client](https://github.com/tldr-pages/tldr-python-client)
- [GitHub - khalidx/typescript-cli-starter](https://github.com/khalidx/typescript-cli-starter)
- [GitHub - pwaller/pyfiglet](https://github.com/pwaller/pyfiglet)
- [npm - cowsay](https://www.npmjs.com/package/cowsay)
- [Good First Issue aggregator](https://goodfirstissue.dev/)
- [MunGell/awesome-for-beginners](https://github.com/MunGell/awesome-for-beginners)

## Page 2 Research Additions (Context Windows)

- [2026-01] "Lost in the Middle" paper: Liu et al. TACL 2024, 2500+ citations (source: arxiv.org/abs/2307.03172)
- [2026-01] U-shaped performance curve: 15-20% accuracy drop for middle-positioned information vs beginning/end
- [2026-01] GPT-3.5-Turbo multi-doc QA: mid-context performance dropped BELOW closed-book baseline (56.1%)
- [2026-01] RoPE (Rotary Position Embedding) causes long-term decay prioritizing beginning/end tokens
- [2026-01] Auto-compaction threshold varies: 75-95% depending on configuration (source: Claude Code GitHub issues)
- [2026-01] 80% rule: practitioners recommend staying within 80% of practical (not theoretical) context limit
- [2026-01] Quadratic attention costs: self-attention scales O(n²) with token count
- [2026-01] Qodo 2025 survey: 65% of devs report AI missing context in refactoring; 66% cite "almost right" solutions as top frustration (source: qodo.ai/reports/state-of-ai-code-quality/)
- [2026-01] 19.7% of AI package suggestions are hallucinated; GPT-4 24.2%, Gemini 64.5% (source: Dep-Hallucinator research)
- [2026-01] AI writes code "at senior engineer level" but makes "design decisions at junior level" (source: Pete Hodgson blog)
- [2026-01] OpenSSF security guide: never let AI include API keys, passwords, or secrets in code output (source: best.openssf.org)

## Page 5 Research Additions (CLAUDE.md Structure)

- [2026-01] IFScale benchmark: models peak at 150-200 instructions; performance degrades uniformly with density (source: arxiv.org/html/2507.11538v1)
- [2026-01] CLAUDE.md typical token usage: ~750 tokens (0.4% of context) at session baseline (source: code.claude.com/docs)
- [2026-01] Project rules support path-specific YAML frontmatter with glob patterns in .claude/rules/*.md (source: code.claude.com/docs/en/memory)
- [2026-01] Import max depth: 5 hops for @path/to/file syntax; not evaluated in code blocks (source: code.claude.com/docs)

## Page 6 Research Additions (CLAUDE.md Content)

- [2026-01] "Never send an LLM to do a linter's job" - exclude style rules that can be automated (source: humanlayer.dev/blog/writing-a-good-claude-md)
- [2026-01] WHAT/WHY/HOW framework: tech stack (what), project purpose (why), workflow commands (how) (source: humanlayer.dev)
- [2026-01] Prefer pointers over copies - don't embed code snippets that become outdated (source: humanlayer.dev)
- [2026-01] HumanLayer's production CLAUDE.md is under 60 lines; 150 focused lines > 300 verbose lines (source: maxitect.blog)
- [2026-01] GitHub analysis: average CLAUDE.md files are 485-535 words across 2,500+ repos (source: GitHub Blog)
- [2026-01] Arize study: 5-10% accuracy improvement from optimized CLAUDE.md content (source: arize.com/blog)
- [2026-01] LangGraphJS CLAUDE.md organizes by: Build/Test Commands, Code Style, Library Architecture (source: github.com/langchain-ai/langgraphjs)
- [2026-01] Metabase uses skills-based organization pointing to .claude/skills/ directory (source: github.com/metabase/metabase)
- [2026-01] Progressive disclosure pattern: reference agent_docs/*.md files instead of embedding content (source: humanlayer.dev)

## Page 7 Research Additions (AGENTS.md)

- [2026-01] AGENTS.md formalized mid-2025 through collaboration between OpenAI, Google, Sourcegraph (source: agents.md)
- [2026-01] Linux Foundation AAIF (Agentic AI Foundation) launched Dec 2025 to steward AGENTS.md (source: linuxfoundation.org)
- [2026-01] AAIF platinum members: AWS, Anthropic, Block, Bloomberg, Cloudflare, Google, Microsoft, OpenAI (source: linuxfoundation.org)
- [2026-01] 60k+ repos use AGENTS.md; 25+ tools support it natively (source: agents.md, github.blog)
- [2026-01] AGENTS.override.md replaces (not supplements) standard AGENTS.md in same directory (source: developers.openai.com/codex)
- [2026-01] Codex config: project_doc_max_bytes default 32 KiB; project_doc_fallback_filenames configurable (source: developers.openai.com/codex)
- [2026-01] Claude Code does NOT natively support AGENTS.md; workaround is @AGENTS.md import in CLAUDE.md (source: github.com/anthropics/claude-code/issues/6235)
- [2026-01] Codex v0.80.0 (Jan 2026): project-level .codex/config.toml support; macOS MDM enterprise config (source: developers.openai.com/codex/changelog/)
- [2026-01] Codex sandbox: .git/ and .codex/ remain read-only even in workspace-write mode (source: developers.openai.com/codex/security/)
- [2026-01] Context degradation symptoms: repetitive cycling, forgetting key details, snowball effect of errors (source: jameshoward.us)
- [2026-01] Handoff summaries reduce context transfer from 10k+ tokens to under 2k tokens (source: blackdoglabs.io)
- [2026-01] Crystal and CCManager: tools for managing multiple parallel Claude Code sessions with worktrees (source: github.com/stravu/crystal, github.com/kbwo/ccmanager)
- [2026-01] Practitioners report 3-5 parallel sessions optimal; beyond 5 merge complexity eats gains (source: addyosmani.com)
- [2026-01] MODULE 3 PLANNING - Context Engineering Fundamentals research:
- [2026-01] Context engineering = "full information ecosystem filling context window" vs prompt engineering = "instruction crafting" (source: MIT Tech Review, Thoughtworks)
- [2026-01] Most agent failures are context failures, not model failures (source: inkeep.com/blog, galileo.ai)
- [2026-01] Multi-turn conversations: 39% avg performance drop vs single-turn across all top LLMs (source: arxiv.org/html/2505.06120v1)
- [2026-01] Context pollution quantifiable: cosine similarity CP = 1 - S(anchor, current); >0.45 = reset (source: kurtiskemple.com)
- [2026-01] GitClear 211M lines analysis: 2-3x higher code duplication in AI-generated code with vibe coding (source: gitclear.com)
- [2026-01] U-shaped attention curve: models prioritize beginning/end of context; middle-section info degrades (source: Chroma Research, arxiv NoLiMa)
- [2026-01] Test-as-specification outperforms narrative: 231/315 vs 222/315 successful code gen attempts (source: arxiv.org/html/2311.07599)
- [2026-01] Prompt specificity: simpler tasks plateau ~100 words; complex domains improve through 200+ words (source: arxiv.org/html/2508.03678)
- [2026-01] 95%+ of successful code implementations happen in first prompt attempt (source: arxiv.org/html/2411.06774v1)
- [2026-01] "Rules didn't constrain agents; they unlocked deeper work by reducing environmental uncertainty" (source: tessl.io/blog)
- [2026-01] Just-in-time retrieval: lightweight identifiers + dynamic loading outperforms exhaustive front-loading (source: anthropic.com/engineering)
- [2026-01] Batch context strategy: collect all context, send as single fresh prompt to avoid answer bloat (source: prompthub.us/blog)
- [2026-01] Multi-turn code gen: linear patterns safer than exploratory tree patterns; "answer bloat" accumulates errors (source: arxiv multi-turn survey)
- [2026-01] Context pollution recovery: re-anchoring (restate objective), reset (fresh start), batch context, clarification loops (source: kurtiskemple.com)
- [2026-01] Prompt anti-patterns: vagueness, missing context, negative constraints, SRP violations, formatting ambiguity (source: blog.surkar.in, dev.to)
- [2026-01] MODULE 3 PAGE 3 - Context Failure Patterns research:
- [2026-01] "Slopsquatting" attack: ~20% of AI-generated package names are nonexistent; attackers publish malicious packages with hallucinated names (source: infoworld.com/article/3822251)
- [2026-01] 10-step workflow at 90% per-step reliability = ~35% end-to-end reliability (compound failure) (source: beam.ai)
- [2026-01] AI-generated code described as "statistically camouflaged bugs" - syntax correct, logic plausible, errors hidden until runtime (source: pluralistic.net)
- [2026-01] Context pollution vs exhaustion distinction: pollution = irrelevant info degrades quality; exhaustion = running out of working memory (source: philschmid.de)
- [2026-01] Reset indicators: >70% context utilization, 3+ failed corrections, repetitive loops, multiple compactions (source: mcpcat.io, goose/block)
- [2026-01] "Thread fold" technique: before reset, ask agent to summarize for handoff to reduce context transfer from 10k+ to <2k tokens (source: blackdoglabs.io)
- [2026-01] MODULE 3 PAGE 4 - Project Context Fundamentals research:
- [2026-01] "When AI struggles to locate files or understand patterns, humans likely will too" - AI mistakes as organizational signals (source: benhouston3d.com/blog/agentic-coding-best-practices)
- [2026-01] Greptile 2025: "context management and planning are the core bottlenecks, not just model size" (source: greptile.com/state-of-ai-coding-2025)
- [2026-01] 72.6% of CLAUDE.md files prioritize software architecture specifications (source: arxiv.org/html/2511.09268v1)
- [2026-01] Descriptive naming: 34.2% exact match vs 16.6% obfuscated; semantic similarity 0.874 vs 0.802 (source: arxiv.org/html/2307.12488v5)
- [2026-01] Python relies more on naming than Java due to lack of static typing; dynamically typed langs need more explicit context (source: arxiv naming study)
- [2026-01] Flat, predictable directory structures perform better than deeply nested; 3-5 levels optimal (source: propelcode.ai, dev.to monorepo guide)
- [2026-01] Self-contained configs in monorepos preferred; overly interdependent configs force agents to trace multiple files (source: dev.to valuecodes)
- [2026-01] Monorepos provide complete contextual visibility for AI; teams report 60% build time reduction, 40% productivity increase (source: augmentcode.com)
