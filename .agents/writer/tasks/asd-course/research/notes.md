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
- Professional developers "do not vibe code they carefully control agents through planning and supervision"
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
- "That 'free' context space isn't wasted it's where reasoning happens"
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
- [2026-01] MODULE 3 PAGE 10 - Prompt Anatomy research:
- [2026-01] Context-instruction pattern: provide context before directive since LLMs process sequentially (source: learnprompting.org, anthropic.com/engineering)
- [2026-01] Under-specification causes 22.6% lower accuracy; 2x more likely to regress on model updates (source: arxiv.org/html/2505.13360v1)
- [2026-01] Ambiguous descriptions: 25-30% Pass@1 reduction; contradictory descriptions: up to 40% reduction (source: arxiv.org/html/2507.20439)
- [2026-01] COSTAR framework: Context, Objective, Style, Tone, Audience, Response format (source: lakera.ai/blog/prompt-engineering-guide)
- [2026-01] Model comprehension drops ~12% per 100 words beyond 500-word threshold (source: dev.to/superorange0707)
- [2026-01] Prompt structure can vary code translation performance by up to 40% (source: arxiv.org/abs/2411.10541)
- [2026-01] Detailed prompts reduce back-and-forth refinements by 68% for straightforward tasks (source: Microsoft Developer Tools research)
- [2026-01] MODULE 3 PAGE 11 - Prompt Patterns research:
- [2026-01] Explore-plan-code-verify: structured workflow with 4 phases; prevents "almost correct code syndrome" (source: anthropic.com/engineering)
- [2026-01] PDCA study: structured approach used fewer tokens, better test coverage; unstructured used 80% tokens on troubleshooting (source: InfoQ articles/PDCA-AI-code-generation)
- [2026-01] Test-as-specification: TiCoder user study showed 40% to 84% task correctness improvement (source: arxiv.org/html/arXiv:2404.10100)
- [2026-01] TGen framework: test-driven prompts improved HumanEval from 82.3% to 90.8% (source: arxiv.org/html/2402.13521v2)
- [2026-01] Chain-of-thought reduces logical errors up to 25%; few-shot outperforms zero-shot by 25-40% (source: nucamp.co/blog/ai-essentials)
- [2026-01] Skeleton-of-Thought: 2x+ speed improvement on 8/12 models; 60% match/exceed traditional quality (source: github.com/imagination-research/sot)
- [2026-01] Boris Cherny workflow: Plan Mode first, iterate plan, then auto-accept; "A good plan is really important!" (source: venturebeat.com)
- [2026-01] "Right altitude" for specificity: specific enough to guide, flexible enough for heuristics (source: anthropic.com/engineering/effective-context-engineering)
- [2026-01] MODULE 3 PAGE 12 - Prompt Anti-Patterns research:
- [2026-01] "Prompt smells" defined: semantic/syntactic characteristics resulting from imprecise prompt engineering that undermine desirability, explainability, traceability (source: arxiv.org/html/2401.12611v1)
- [2026-01] Three prompt smell categories: vagueness/ambiguity, overcomplexity, incoherent chain-of-thought (source: arxiv.org/html/2401.12611v1)
- [2026-01] Pink elephant problem: negative instructions cause model to focus on prohibited concept via ironic process theory (source: eval.16x.engineer)
- [2026-01] Token generation is positive selection - choosing next token by probability, not avoiding tokens (source: gadlet.com/posts/negative-prompting/)
- [2026-01] LLMs perform worse with more "DO NOTs" in prompt (source: eval.16x.engineer)
- [2026-01] First prompt study: 95%+ successful implementations occur on first attempt; iteration rarely rescues flawed prompts (source: arxiv.org/abs/2411.06774, ACM ISSTA 2025)
- [2026-01] Reframe negative to positive: "Don't use markdown" → "Write as flowing prose paragraphs" (source: Anthropic Claude 4 Best Practices)
- [2026-01] Overloaded prompt anti-pattern: multiple unrelated tasks in one request causes partial/incomplete results (source: EPAM single-responsibility agents)
- [2026-01] GitHub Copilot docs recommend breaking complex tasks into smaller steps (source: github.blog/developer-skills/)
- [2026-01] MODULE 4 PLANNING - Context Engineering Deep Dive research:
- [2026-01] 99% of tokens in Claude 4 Sonnet usage are input tokens (accumulated trajectory), only 1% generated (source: philschmid.de/context-engineering-part-2)
- [2026-01] Manus: typical complex task requires ~50 tool calls on average; each adds to context burden (source: manus.im/blog/Context-Engineering)
- [2026-01] Performance decline begins at ~50% of max context; 11/12 models below 50% accuracy at 32k tokens (source: demiliani.com, NoLiMa benchmark)
- [2026-01] "Context Rot" study: models don't use context uniformly; performance grows unreliable as input length grows, even with perfect retrieval (source: research.trychroma.com/context-rot)
- [2026-01] The 70% rule: compact proactively at 70% capacity; don't wait for 95% auto-compact (source: mcpcat.io/guides/managing-claude-code-context/)
- [2026-01] Boris Cherny throws away 10-20% of Claude Code sessions that end up nowhere (source: venturebeat.com)
- [2026-01] Anthropic Sept 2025: context editing + memory tool = 39% agent performance improvement, 84% token reduction (source: anthropic.com/news/context-management)
- [2026-01] Manus summarization: keep last 3 turns raw to preserve "rhythm"; summarize oldest 20 turns if context exceeds 128k (source: manus.im/blog/Context-Engineering)
- [2026-01] Restorable compression: drop web content but preserve URLs; omit docs but keep paths - shrinks without permanent loss (source: manus.im)
- [2026-01] Factory.ai finding: traditional metrics like ROUGE don't capture whether agent can continue working effectively after compression (source: factory.ai/news/evaluating-compression)
- [2026-01] Thread fold technique: ask agent to summarize for handoff; reduces context transfer from 10k+ to <2k tokens (source: various practitioner blogs)
- [2026-01] Claude Code auto-compact: documented at 95% capacity, but observed behavior at 75% (leaving 25% for reasoning) (source: github.com/anthropics/claude-code/issues, HyperDev)
- [2026-01] Bug reports: auto-compact sometimes triggers at 8-12% remaining "instead of 95%+" causing constant interruptions (source: GitHub issues #18705)
- [2026-01] What survives compression: recent tool calls, explicit decisions, current file, error messages (if <50 lines verbatim)
- [2026-01] What gets lost in compression: file paths (low-entropy), nuanced conditional rules, early-stated information, implicit connections (source: factory.ai/news/evaluating-compression)
- [2026-01] Codex GPT-5.1-Max: first model "natively trained to operate across multiple context windows through compaction" (source: openai.com/index/gpt-5-1-codex-max/)
- [2026-01] Cursor 2.0: up to 8 agents in parallel on single prompt; each in isolated codebase copy (source: cursor.com/blog/2-0)
- [2026-01] Copilot CLI Jan 2026: /compact for manual compression, /context for token usage, --resume with TAB completion (source: github.blog/changelog/2026-01-14)
- [2026-01] Aider repo map: sends concise map of git repo with key classes/functions; uses graph ranking for relevance; --map-tokens default 1K (source: aider.chat/docs/repomap.html)
- [2026-01] CLAUDE.md hierarchy: ~/.claude/CLAUDE.md (global) → ./CLAUDE.md (project) → .claude/rules/*.md; loaded recursively (source: code.claude.com/docs/en/memory)
- [2026-01] File system as ultimate context: unlimited size, persistent, directly operable by agent (source: manus.im)
- [2026-01] Scratchpad best practice: add 1-2k token scratchpad; summarize each turn; rotate as conversation grows (source: medium.com/@deolesopan)
- [2026-01] Multi-agent scratchpad: give Claude instances separate working scratchpads; tell them which to write/read (source: anthropic.com/engineering/claude-code-best-practices)
- [2026-01] todo.ai philosophy: agents tracking tasks internally creates closed system lost after restart; external todo is permanent record (source: github.com/fxstein/todo.ai)
- [2026-01] AGENTS.md adoption: 60k+ repos; projects with detailed AGENTS.md average 35-55% fewer agent-generated bugs (source: agents.md, infoq.com)
- [2026-01] Claude Diary plugin: /reflect command analyzes entries and generates CLAUDE.md updates; strengthens weak rules (source: rlancemartin.github.io/2025/12/01/claude_diary/)
- [2026-01] Plan Mode: Shift+Tab twice; read-only tools only (Read, LS, Glob, Grep, Task, TodoRead/Write, WebFetch/Search) (source: lucumr.pocoo.org/2025/12/17/what-is-plan-mode/)
- [2026-01] Explore-plan-code-commit: explicitly ask Claude NOT to code initially to prevent premature implementations (source: anthropic.com/engineering/claude-code-best-practices)
- [2026-01] Small iteration strategy: "Plan what you will do in next 30 minutes or less" for Plan Mode effectiveness
- [2026-01] Boris Cherny verification: "Give Claude a way to verify its work" = 2-3x quality improvement; uses browser tools, test runners (source: venturebeat.com)
- [2026-01] TDD with agents: "Everything that makes TDD a slog for humans makes it perfect for AI - clear, measurable, binary goals" (source: latent.space/p/anita-tdd)
- [2026-01] TGen framework: test-driven prompts improved HumanEval from 82.3% to 90.8% (source: arxiv.org/html/2402.13521v2)
- [2026-01] PDCA framework: task-level planning produces atomic commits; red-green test cycles catch issues early; validation checkpoints (source: infoq.com/articles/PDCA-AI-code-generation/)
- [2026-01] Generator-Critic pattern: one agent generates, second reviews; loop until review passes (source: developers.googleblog.com/multi-agent-patterns)
- [2026-01] Checkpointing: every user prompt creates checkpoint automatically; persists across sessions; auto-cleanup after 30 days (source: code.claude.com/docs/en/checkpointing)
- [2026-01] Rewind: Esc+Esc or /rewind; options for conversation-only, code-only, or both; Bash changes NOT tracked (source: claudelog.com/mechanics/rewind/)
- [2026-01] "Don't correct, restart": asking agent to undo and retry consumes more context with incorrect reasoning; better to revert all and start fresh (source: arguingwithalgorithms.com)
- [2026-01] Parallel sessions: Boris runs 5 Claudes in terminal tabs numbered 1-5, plus 5-10 on claude.ai (source: venturebeat.com)
- [2026-01] Optimal parallel count: 3-5 agents usually beats 8-10; beyond that merge complexity eats gains (source: simonwillison.net)
- [2026-01] Git worktrees: share everything under hood with no duplicate objects; parallel views into same codebase (source: simonwillison.net)
- [2026-01] Context debugging: agent forgetting instructions, losing consistency, repeating mistakes = symptoms of context issues (source: ttoss.dev/blog)
- [2026-01] Multi-file refactoring: tools with cross-file consistency show 89% accuracy vs 62% for file-isolated tools (source: augmentcode.com)
- [2026-01] Reset at 85% context; compact at 70-85%; continue below 70% (source: deepwiki.com/FlorianBruniaux/claude-code-ultimate-guide)
- [2026-01] "Corollary of Compounding Contextual Error": each interaction without resolution decreases success likelihood (source: deepwiki.com)
- [2026-01] Sessions > 15-20 messages benefit from reset regardless of token utilization (source: gigamind.dev/blog/ai-code-degradation)
- [2026-01] Session logs reduced debugging time 40%; context libraries decreased redesign incidents 70% (source: mcpcat.io)
- [2026-01] Factory.ai "Anchored Iterative Summarization" outperforms regenerating summaries (4.04 vs 3.43 accuracy) (source: factory.ai/news/evaluating-compression)
- [2026-01] Tiered compression: input guard, placeholder compression (~30% reduction), session handoff (~100k to ~500 tokens) (source: hadijaveed.me)
- [2026-01] AgentFold context folding: 92% token reduction (91k to ~7k after 100 turns); granular condensation + deep consolidation (source: arxiv.org/html/2510.24699v1)
- [2026-01] Amp replaced /compact with /handoff: new thread with packaged context + explicit goal (source: tessl.io/blog)
- [2026-01] JetBrains: observation masking with 10-turn window achieved 2.6% higher solve rates, 52% lower cost vs unmanaged (source: blog.jetbrains.com/research/2025/12)
- [2026-01] Session handoff compression: 100k tokens → ~500 tokens of pure signal with structured format (source: hadijaveed.me)
- [2026-01] MODULE 4 PAGE 4 - Context Window Mechanics research:
- [2026-01] RULER benchmark (NVIDIA): half of models claiming 32k+ cannot maintain performance at that length (source: arxiv.org/abs/2404.06654)
- [2026-01] NoLiMa: at 32k tokens, 11/12 models dropped below 50% of short-context baseline; GPT-4o from 99.3% to 69.7% (source: arxiv.org/abs/2502.05167)
- [2026-01] Effective context typically 30-60% of stated maximum; Llama 3.1 70B: 64k effective vs 128k stated (source: arxiv.org/html/2410.18745v1)
- [2026-01] Quadratic attention: doubling context = 4x cost; 100k vs 8k context = ~156x cost increase (source: IBM Research)
- [2026-01] Training position distribution: indices ≤1024 = 80%+ of training; ≥1536 = <5% (source: arxiv effective context study)
- [2026-01] Amazon Science: 30k whitespace tokens alone caused 7-48% performance drops depending on model/task (source: arxiv.org/html/2510.05381v1)
- [2026-01] Claude 4.5 context awareness: native token budget tracking in system warnings (source: platform.claude.com/docs)
- [2026-01] MODULE 4 PAGE 5 - Lost-in-the-Middle research:
- [2026-01] Liu et al. "Lost in the Middle" paper: Stanford/Meta, arXiv July 2023, TACL 2024; primacy/recency bias in LLMs (source: arxiv.org/abs/2307.03172)
- [2026-01] GPT-3.5-Turbo with 20-30 docs: >20% perf drop when answer in middle; sometimes worse than closed-book baseline (source: Liu et al.)
- [2026-01] Primacy effect appeared in 73/104 instances (70%) across models and tasks (source: arxiv.org/html/2406.15981v1)
- [2026-01] Chroma 2025: models performed BETTER on shuffled docs than logically structured ones (shuffling avoids predictable middle) (source: research.trychroma.com/context-rot)
- [2026-01] RoPE dimension inefficiency: masking first 16 dimensions slightly increases performance; masking last causes degradation (source: arxiv.org/html/2502.11276v1)
- [2026-01] RoPE++ (Dec 2025): reincorporates imaginary component; improves long-context on RULER/BABILong (source: arxiv.org/html/2512.07525v1)
- [2026-01] Claude docs: place long docs at TOP, query at BOTTOM; up to 30% improvement for complex multi-doc inputs (source: platform.claude.com/docs)
- [2026-01] Claude Code 1M context: Aug 2025, Sonnet 4/4.5 only, beta header `context-1m-2025-08-07`, 2x input pricing (source: anthropic.com/news/1m-context)
- [2026-01] Claude 4.5 context awareness: receives budget tags and token usage warnings after tool calls (source: platform.claude.com/docs/en/build-with-claude/context-windows)
- [2026-01] Codex context: 272k input + 128k output = 400k total budget (source: github.com/openai/codex/issues/4728)
- [2026-01] Codex GPT-5.2 (Dec 2025): native compaction training, 24+ hour tasks, handoff summaries (source: openai.com/index/introducing-gpt-5-2-codex/)
- [2026-01] Cursor dynamic context discovery (Jan 2026): 46.9% token reduction, writes large outputs to files (source: infoq.com/news/2026/01/cursor-dynamic-context-discovery/)
- [2026-01] Cursor worktrees: max 20 per workspace, auto-cleanup at 6 hours (source: cursor.com/docs/configuration/worktrees)
- [2026-01] Copilot memory (Jan 2026): cross-agent memory with just-in-time validation, 7% PR merge rate increase (source: github.blog/ai-and-ml/github-copilot/building-an-agentic-memory-system-for-github-copilot/)
- [2026-01] Aider repo map: tree-sitter AST parsing + PageRank ranking, ~1k token default (source: aider.chat/docs/repomap.html)
- [2026-01] Claude Code scratchpad directory: session-specific, isolated from project, no permission prompts (source: github.com/Piebald-AI/claude-code-system-prompts)
- [2026-01] Multi-agent scratchpad pattern: separate write files, shared read files for coordination (source: anthropic.com/engineering/claude-code-best-practices)
- [2026-01] Todo.ai framework: AI-native task tracking using TODO.md, avoids GitHub Issues API overhead (source: github.com/fxstein/todo.ai)
- [2026-01] MCP Scratchpad Server exists for Claude Code sub-agent context sharing (source: github.com/pc035860/scratchpad-mcp)
- [2026-01] "Markdown is working memory on disk" - context window as RAM, filesystem as disk metaphor (source: github.com/OthmanAdi/planning-with-files)
- [2026-01] MODULE 5 PLANNING - Output Validation and Iteration research:
- [2026-01] AI code produces 10.83 issues/PR vs 6.45 human = 1.7x more issues (source: coderabbit.ai/blog/state-of-ai-vs-human-code-generation-report)
- [2026-01] 45% of AI-generated code contains security flaws (source: veracode.com/blog/genai-code-security-report/)
- [2026-01] Security failures by type: XSS 86%, log injection 88%, SQL injection 20% (source: veracode.com/blog/ai-generated-code-security-risks/)
- [2026-01] Java highest security failure rate at 72%; AI code 2.74x more XSS, 1.91x insecure object refs (source: CodeRabbit report)
- [2026-01] Logic errors 1.75x, maintainability 1.64x, security 1.57x, performance 1.42x in AI vs human code (source: CodeRabbit)
- [2026-01] Code readability issues 3x more common; excessive I/O 8x more common in AI PRs (source: helpnetsecurity.com/2025/12/23/)
- [2026-01] Package hallucination rate: commercial 5.2%, open source 21.7%, CodeLlama >33%, GPT-4 Turbo 3.59% (source: theregister.com/2025/04/12/)
- [2026-01] 58% of hallucinated package names reappear across multiple runs; "slopsquatting" attack vector (source: trendmicro.com)
- [2026-01] Seven error categories: conditional, garbage code, math/logic, formatting, operation order, API misuse, index off-by-one (source: arxiv.org/html/2411.01414v1)
- [2026-01] METR study: developers predicted 24% time savings, actual 19% SLOWER with AI tools (source: metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [2026-01] Only 3% "highly trust" AI code; 46% don't fully trust; 33% say they trust (source: index.dev/blog/developer-productivity-statistics-with-ai-tools)
- [2026-01] Claude Opus 4.5: 56% secure without prompting, 69% with security guidance (source: qodo.ai/reports/state-of-ai-code-quality/)
- [2026-01] GitClear: code churn doubled 2021-2024; 4x code cloning with AI (source: gitclear.com/ai_assistant_code_quality_2025_research)
- [2026-01] Cortex report: PRs/author +20%, incidents/PR +23.5%, change failure +30% (source: theregister.com/2025/12/17/ai_code_bugs/)
- [2026-01] "Fix loop of death": agents stuck fixing one bug by creating three more (source: forum.cursor.com/t/75608)
- [2026-01] Simon Willison: "Hallucinations in code are the least harmful... run it and hallucinated methods are instantly obvious" (source: simonwillison.net/2025/Mar/2/)
- [2026-01] Boris Cherny: "Give Claude a way to verify its work... 2-3x quality improvement" (source: mckayjohns.substack.com)
- [2026-01] Spotify verification: deterministic verifiers + LLM judge; agent self-corrects 50% when judge vetoes (source: engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3)
- [2026-01] Confabulation vs hallucination: confabulation fills gaps with plausible but unfounded details; hallucination industry-standard term (source: integrative-psych.org)
- [2026-01] Extended thinking triggers: "think", "think hard", "think harder", "ultrathink" (source: anthropic.com/engineering/claude-code-best-practices)
- [2026-01] Two-approval rule for AI PRs: requires 2 human approvals given paradigm shift in authorship (source: anthropic.com/engineering/claude-code-best-practices)
- [2026-01] 30% context rule: restart session when remaining context drops below 30% (source: getmaxim.ai/articles/context-window-management-strategies)
- [2026-01] The 70/30 problem: AI gets 70% done fast, last 30% takes longer than writing it clean from start (source: cerbos.dev/blog/productivity-paradox-of-ai-coding-assistants)
- [2026-01] MODULE 5 PAGE 2 - Common Quality Issues research:
- [2026-01] AI generates "surface-level correctness": looks right, compiles, but skips control-flow protections (source: coderabbit.ai/blog/state-of-ai-vs-human-code-generation-report)
- [2026-01] Copilot-active repos: 40% higher secret leak incidence vs average repos (source: apiiro.com/blog/ai-generated-code-security/)
- [2026-01] 11,908 live secrets in Common Crawl LLM training data; one API key appeared 57,029 times (source: trufflesecurity.com/blog)
- [2026-01] Code duplication 4x increase during AI adoption; 5+ line duplicates increased 8x in 2024 (source: gitclear.com/ai_assistant_code_quality_2025_research)
- [2026-01] Refactoring dropped from 24.1% (2020) to 9.5% (2024); AI excels at adding code, rarely refactors (source: gitclear.com)
- [2026-01] Junior devs (<2yr): lowest quality improvements (51.9%) but highest confidence shipping without review (60.2%) (source: qodo.ai/reports)
- [2026-01] Senior devs (10+yr): highest quality benefits (68.2%) but most cautious - only 25.8% confident shipping without review (source: qodo.ai/reports)
- [2026-01] MODULE 5 PAGE 5 - Categories of Agent Errors research:
- [2026-01] ICSE 2025: 13 semantic characteristics in 7 categories, 14 syntactic characteristics across 558 incorrect solutions (source: arxiv.org/html/2406.08731)
- [2026-01] Misunderstanding dominates: 54.4% missing corner cases HumanEval+; 69.1% residual logic misunderstanding APPS+ (source: arxiv.org/html/2407.06153v1)
- [2026-01] Over 70% failures in RTL code gen stem from misinterpreting specs, not syntax (source: arxiv.org/html/2407.06153v1)
- [2026-01] Garbage code: 60% of outputs when prompts >150 words or solutions >12 lines (source: arxiv.org/html/2406.08731)
- [2026-01] API misuse breakdown: intent 30.4%, confabulation 40.9%, missing params 3%, redundancy 5.3% in Python (source: arxiv.org/html/2503.22821v1)
- [2026-01] 84.21% of incorrect code requires >50 edits to fix; 52.63% requires >200 edits (source: arxiv.org/html/2406.08731)
- [2026-01] Six root causes: misleading spec, demo impact, edge oversight, misleading signature, positional sensitivity, trained knowledge errors (source: arxiv.org/html/2411.01414v1)
- [2026-01] Index errors: 15 instances HumanEval+ regular, 56 instances LiveCodeBench regular; 2x failure on edge inputs (source: arxiv.org/html/2411.01414v1)
- [2026-01] Smaller models (InCoder/CodeGen): 7-25% meaningless snippets; GPT-4: 0% meaningless but more constant/arithmetic errors (source: arxiv.org/html/2406.08731)
- [2026-01] Cross-language confusion: Python split() vs Java split() - agent assumes regex support from wrong language (source: arxiv.org/html/2503.22821v1)
- [2026-01] Session degradation: responses slow, file re-reading, questions about established constraints, frequent compaction (source: 0xhagen.medium.com)
- [2026-01] Claude Code freezes: UI shows 0 tokens, 5+ minutes stuck, requires session restart (source: GitHub issues #16590, #13224, #8658)
- [2026-01] Codex degradation: "Stream disconnected before completion" even with context remaining (source: OpenAI Community Forum)
- [2026-01] Cursor infinite loop: executes same terminal command repeatedly without recognition (source: forum.cursor.com)
- [2026-01] AI code quality: unused constructs, hardcoded debugging, dead code more common than human code (source: IEEE Spectrum)
- [2026-01] 70% problem (Addy Osmani): AI gets 70% of code rapidly but remaining 30% (edge cases, security, integration) takes as long as ever (source: addyo.substack.com)
- [2026-01] MODULE 5 PAGE 9 - Effective Feedback Patterns research:
- [2026-01] Microsoft DevTools: explicit specifications reduced back-and-forth refinements by 68% (source: graphite.com/guides/better-prompts-ai-code)
- [2026-01] Qodo 2025: 81% quality improvement with AI review vs 55% without (source: qodo.ai/reports/state-of-ai-code-quality/)
- [2026-01] Few-shot prompting: 15-40% accuracy improvement vs zero-shot (source: promptingguide.ai/techniques/fewshot)
- [2026-01] Constraint-based feedback outperforms explanation-heavy feedback for corrections (source: augmentcode.com/blog/how-to-build-your-agent-11-prompting-techniques)
- [2026-01] CLAUDE.md mistake memory pattern: document errors → commit to git → agent reads next session → error prevented (source: brandoncasci.com)
- [2026-01] Technical debt to correct AI errors: 5.6-9.1 minutes per instance (source: metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [2026-01] Self-correction performance: 49% to 92% task success with iterative feedback loops (source: dev.to/louis-sanna/self-correcting-ai-agents)
- [2026-01] Batch corrections: multiple independent issues in single message reduces iteration round trips (source: anthropic.com/engineering/claude-code-best-practices)
- [2026-01] MODULE 5 PAGE 10 - Showing vs Telling research:
- [2026-01] DevGPT study: "question" pattern avg 11.16 prompts, "recipe" pattern avg 7.07 prompts (37% fewer iterations) (source: arxiv.org/html/2506.01604v1)
- [2026-01] Self-Refine framework: GPT-4 improved code optimization 8.7 units, readability 13.9 units via self-critique (source: learnprompting.org/docs/advanced/self_criticism/self_refine)
- [2026-01] DeepSeek R1: few-shot prompting degrades performance in advanced reasoning models (source: arxiv.org/abs/2412.02906)
- [2026-01] Claude Code docs: "Look at how existing widgets are implemented... HotDogWidget.php is a good example" pattern reference approach (source: anthropic.com/engineering/claude-code-best-practices)
- [2026-01] Trust calibration research: 84% use AI tools but only 33% trust accuracy (down from 43%), 3% high trust, 46% distrust (source: Stack Overflow 2025)
- [2026-01] METR study: 39 percentage-point perception gap; devs predicted 24% faster, actually 19% slower (source: metr.org)
- [2026-01] Automation bias: Stanford 2024 found AI-assisted devs introduced MORE security vulns (SQL injection, weak validation) (source: Stanford research)
- [2026-01] Expertise paradox: Experts under-rely on AI (dermatology study), novices over-rely; neither calibrates well (source: multiple 2024-25 studies)
- [2026-01] 66% of devs spend more time fixing "almost-right" AI code than they save; #1 frustration (45% cite) (source: Stack Overflow 2025)
- [2026-01] 75% would still ask humans "when I dont trust AIs answers" - appropriate calibration emerging (source: FAccT 2024)
- [2026-01] MODULE 6 - Git Workflows for ASD research:
- [2026-01] AI code churn 41% higher than human code; overall churn doubled 2021-2024 (source: gitclear.com/ai_assistant_code_quality_2025_research)
- [2026-01] Git worktrees: share .git directory, separate working dirs, lightweight vs clones (source: git-scm.com/docs/git-worktree)
- [2026-01] Worktrees enable parallel agents: isolation prevents file clobbing, context pollution, build conflicts (source: medium.com/@mabd.dev/git-worktrees)
- [2026-01] incident.io: cost diff $0.10→$0.40 negligible vs 20 minutes saved with parallel agents (source: incident.io/blog/shipping-faster-with-claude-code-and-git-worktrees)
- [2026-01] Claude Code auto-adds Co-authored-by: Claude <noreply@anthropic.com>; configurable via includeCoAuthoredBy (source: deployhq.com/blog/git-with-claude-code)
- [2026-01] AI attribution study: 95.2% commits show AI usage, 29.5% explicit disclosure; Claude 80.5% vs Copilot 9% (source: arxiv.org/html/2512.00867v1)
- [2026-01] Proposed AI-assistant: trailer format as alternative to Co-authored-by abuse (source: bence.ferdinandy.com/2025/12/29/dont-abuse-co-authored-by)
- [2026-01] AI merge conflict resolution cuts discovery time up to 70% (source: arcadsoftware.com/ai-merge-conflicts)
- [2026-01] EU AI Act enforcement August 2026; ISO 42001 de facto AI governance certification (source: introl.com/blog/compliance-frameworks-ai)
- [2026-01] US: purely AI code not copyrightable (human authorship required); UK CDPA: computer-generated works protected (source: copyright.gov/ai, cooley.com)
- [2026-01] 63% enterprises limit AI data input, 61% limit employee access, 27% banned GenAI (source: metomic.io)
- [2026-01] Fortune 500 adoption: 70% use Microsoft 365 Copilot, 90% Fortune 100 use GitHub Copilot (source: Microsoft Blog Nov 2024)
- [2026-01] 25% of Google code now AI-assisted (source: thenewstack.io/agentic-cli-era)
- [2026-01] Worktree tools: Claude Squad (tmux), Crystal (desktop), CCManager (CLI), Container Use (Dagger MCP) (source: github.com repos)
- [2026-01] Cursor 2.0: up to 8 parallel agents with automatic worktree isolation (source: cursor.com/docs/agent/modes)
- [2026-01] GitKraken AI commit cleanup: suggests reorganized commit structures with readable messages (source: gitkraken.com/blog/gitkraken-desktop-11-3)
- [2026-01] Conventional Commits: 50/72 rule (50 char summary, 72 char body wrap) (source: conventionalcommits.org)
- [2026-01] NIST AI 600-1 (July 2024): 12 generative AI risks mapped to SOC 2 TSCs (source: trycomp.ai/soc-2-for-ai-companies)
- [2026-01] GitHub Copilot Copyright Commitment: indemnification for qualifying business customers (source: github.com/customer-terms)

- [2026-01] METR July 2025 study: 16 experienced devs, 246 tasks - AI tools made them 19% slower; predicted 24% faster, believed 20% faster (source: metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [2026-01] Jellyfish 2025: teams with extensive AI use create 98% more PRs per developer; 47% more PRs touched per day (source: jellyfish.co/blog/2025-ai-metrics-in-review/)
- [2026-01] Pullflow 2025: code review agent adoption grew from 14.8% (Jan) to 51.4% (Oct 2025) (source: pullflow.com/state-of-ai-code-review-2025)
- [2026-01] Monthly GitHub pushes passed 82 million, merged PRs hit 43 million in 2025 (source: secondtalent.com)
- [2026-01] MergeBERT (Microsoft Research): 64-69% resolution accuracy, 82.4% precision when confident; 46% of suggestions judged unacceptable by developers (source: microsoft.com/research/publication/mergebert)
- [2026-01] GitKraken Desktop 11.2 (June 2025): Auto-resolve with AI for merge conflicts, includes confidence levels and explanations (source: gitkraken.com/blog/gitkraken-desktop-11-2)
- [2026-01] VS Code 1.105 (Oct 2025): AI merge resolution via agentic flow, receives merge base as context (source: code.visualstudio.com/docs/sourcecontrol/merge-conflicts)
- [2026-01] 16% of merge conflicts require information not present in conflicting files (source: MergeBERT research)
- [2026-01] AI Attribution Paradox study (Nov 2025): 14,300 commits across 7,393 repos; Claude 80.5% vs Copilot 9% explicit attribution (source: arxiv.org/abs/2512.00867)
- [2026-01] Proposed AI-assistant trailer format: "AI-assistant: Claude Code v1.0 (Claude Sonnet 4.5)" to avoid Co-authored-by misuse (source: bence.ferdinandy.com)
- [2026-01] Linux kernel RFC: AI cannot use Signed-off-by (DCO issue); use Co-developed-by instead (source: Phoronix)
- [2026-01] US Copyright Office: prompts alone insufficient for authorship; human creative input required (source: copyright.gov/ai)
- [2026-01] IBM AI Attribution Toolkit: questionnaire-based three-tier system (source: aiattribution.github.io)

### Module 7: Security, IP, and Compliance (researched 2026-01-25)

#### Data Handling

- Claude Code transmits: files explicitly read, conversation history, file names/structures; only read files sent (source: code.claude.com/docs/en/data-usage)
- Codex local mode: sandbox with network disabled by default; cloud mode: isolated container with no internet during execution (source: developers.openai.com/codex/security/)
- GitHub Copilot transmits: code snippets (discarded after suggestions), file content, neighboring files, telemetry (source: resources.github.com/learn/pathways/copilot/essentials/how-github-copilot-handles-data/)
- Claude Code data retention: 30 days (Team/Enterprise/API), 5 years if opted-in, ZDR available (source: support.claude.com/en/articles/10440198)
- API log retention reduced to 7 days from September 14, 2025 (source: code.claude.com/docs/en/data-usage)
- GitHub Copilot: prompts retained 28 days (CLI/Mobile/Web), suggestions not retained for business (source: resources.github.com)

#### IP and Legal

- US Copyright Office: purely AI-generated content without sufficient human creative input not copyrightable (source: copyright.gov/ai/)
- Zarya of the Dawn: Copyright Office revoked registration for AI-generated illustrations, retained for human text (source: copyright.gov/ai/)
- UK Data (Use and Access) Act 2025: reports on AI copyright due March 18, 2026 (source: osborneclarke.com)
- EU AI Act: entered force August 1, 2024; GPAI obligations from August 2025 (source: artificialintelligenceact.eu)
- Anthropic $1.5B Bartz settlement: largest publicly reported copyright recovery (source: ropesgray.com)
- USPTO November 2025 guidance: AI treated like any tool; human conception required; AI cannot be inventor (source: uspto.gov)
- 70+ copyright infringement lawsuits filed against AI companies for training (source: copyrightalliance.org)

#### Vendor Policies

- Anthropic enterprise: indemnifies API customers from copyright claims; excludes customer prompts violating terms, willful misconduct, modifications (source: anthropic.com/news/expanded-legal-protections-api-improvements)
- Microsoft Copilot Copyright Commitment: covers Business/Enterprise with required safety systems and mitigations (source: blogs.microsoft.com)
- OpenAI: does NOT train on inputs/outputs from Team, Enterprise, or API by default; ZDR available (source: openai.com/enterprise-privacy/)
- GitHub Copilot Business/Enterprise: telemetry controlled by org admin; no prompt telemetry collected (source: code.visualstudio.com/docs/copilot)

#### Compliance Frameworks

- SOC 2 Type II: baseline for enterprise AI tools; auditors examine prompt handling, IP tracking, AI-specific threats (source: augmentcode.com/guides)
- ISO 42001 (Dec 2023): first international certifiable AI management system standard (source: iso.org/standard/42001)
- EU AI Act timeline: Feb 2025 prohibited AI banned, Aug 2025 GPAI rules, Aug 2026 high-risk rules (source: artificialintelligenceact.eu)
- EU AI Act penalties: €35M or 7% (prohibited), €15M or 3% (high-risk), €7.5M or 1% (false info) (source: digital-strategy.ec.europa.eu)
- HIPAA: BAA mandatory for AI providers handling PHI; OpenAI API has BAA, consumer ChatGPT does not (source: openai.com/index/openai-for-healthcare/)
- Only 28% of organizations have formal comprehensive AI policy (source: ISACA)
- 80% of developers bypass security protocols when using AI coding tools (source: Snyk 2025)
- 70% of organizations report 40%+ of code is AI-generated (source: Checkmarx 2025)

#### Technical Configuration

- Claude Code data exclusion: permissions.deny in .claude/settings.json for file patterns
- Claude Code respects .gitignore by default; use CLAUDE.local.md (gitignored) for sensitive instructions
- GitHub Copilot content exclusion: does NOT apply to CLI, coding agent, or Agent mode in Chat (source: docs.github.com)
- Codex: no official .codexignore support (feature requests #2847, #1397, #5815 pending)
- Environment variables: CLAUDE_CODE_USE_BEDROCK=1, CLAUDE_CODE_USE_VERTEX=1 for cloud provider routing
- Telemetry opt-out: CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC=1 disables all non-essential traffic
- Pre-commit secret detection tools: Gitleaks (industry standard), HashiCorp Vault Radar, GitGuardian
- [2026-01] Claude Code Bedrock config: CLAUDE_CODE_USE_BEDROCK=1, AWS_REGION required (not read from .aws config) (source: code.claude.com/docs/en/amazon-bedrock)
- [2026-01] Claude Code Vertex AI config: CLAUDE_CODE_USE_VERTEX=1, CLOUD_ML_REGION, ANTHROPIC_VERTEX_PROJECT_ID (source: code.claude.com/docs/en/google-vertex-ai)
- [2026-01] Bedrock/Vertex users have non-essential telemetry disabled by default (source: claude code docs)
- [2026-01] Vertex AI regional endpoints carry 10% pricing premium over global endpoints (source: Anthropic pricing)
- [2026-01] Codex Azure config: model_provider = "azure" in ~/.codex/config.toml; Entra ID auth not yet supported (source: learn.microsoft.com)
- [2026-01] GitHub Copilot BYOK (public preview Nov 2025): routes through Azure OpenAI, Bedrock, Vertex AI, or direct API (source: github.blog/changelog)
- [2026-01] GitHub Enterprise Cloud data residency: EU, Australia, US, Japan; dedicated ghe.com subdomain (source: docs.github.com)
- [2026-01] Codex CLI local mode: OS-level sandboxing (Seatbelt macOS, Landlock+seccomp Linux); network disabled by default (source: developers.openai.com/codex/security)
- [2026-01] OpenAI data residency: 10 regions as of Oct 2025 (EU, US, UK, Japan, Canada, South Korea, Singapore, Australia, India, UAE) (source: openai.com/index/expanding-data-residency)

#### Training Data and Licensing (Page 7 Research - 2026-01-25)

- 70+ copyright lawsuits pending against AI companies as of late 2025; doubled from ~30 in 2024 (source: copyrightalliance.org)
- Thomson Reuters v. ROSS Intelligence (Feb 2025): first US court rejection of fair use for AI training; on appeal to Third Circuit (source: reedsmith.com)
- Bartz v. Anthropic (June 2025): split ruling - legal books = fair use, pirated copies from LibGen = not fair use (source: npr.org)
- QEMU AI code ban (June 2025): policy declines AI-generated contributions; DCO compliance is primary rationale (source: qemu.org/docs/master/devel/code-provenance.html)
- Gentoo Linux AI ban (April 2024): forbids AI-assisted contributions citing copyright, quality, ethics (source: wiki.gentoo.org/wiki/Project:Council/AI_policy)
- NetBSD: AI-generated code "presumed tainted," requires prior written approval (source: theregister.com)
- Munich Regional Court GEMA v. OpenAI (Nov 2025): memorization constitutes reproduction under German copyright law (source: ipwatchdog.com)
- Getty v. Stability AI UK (Nov 2025): model weights "never contained a copy" of training images; trademark infringement found for watermark reproduction (source: gettyimages.com)
- Warner Music v. Suno and Udio: settled Nov 2025; licensing deals for AI music platforms in 2026 (source: techcrunch.com)
- LLVM AI policy: "human in the loop" approach; disclosure required, not outright ban (source: discourse.llvm.org)
- License inheritance theory unresolved: no court has ruled AI output inherits training data licenses (multiple sources)

#### Patent and Inventorship (Page 9 Research - 2026-01-25)

- USPTO Nov 2025 Revised Inventorship Guidance: rescinded Feb 2024 guidance; AI treated as tool; no special standard for AI-assisted inventions (source: federalregister.gov/documents/2025/11/28/2025-21457)
- Thaler v. Vidal (Aug 2022): Federal Circuit unanimously held only natural persons can be inventors; SCOTUS declined certiorari (source: cafc.uscourts.gov)
- Global consensus: US, UK, EPO, Germany, Japan, Canada all rule AI cannot be inventor (source: multiple patent offices)
- UK Supreme Court DABUS decision (Dec 2023): inventor must be natural person; ownership via machine accession rejected (source: whitecase.com)
- Nov 2025 guidance: Pannu factors no longer apply to single-human + AI scenarios; only to multiple human joint inventors (source: ailawandpolicy.com)
- Conception standard: "definite and permanent idea of the complete and operative invention" required from human (source: uspto.gov)
- Switzerland (June 2025): more lenient approach allowing Thaler as inventor when he provided data, trained DABUS, recognized output (source: haugpartners.com)
- [2026-01] EU AI Act: entered force Aug 1 2024; Feb 2025 prohibitions; Aug 2025 GPAI rules; Aug 2026 high-risk (source: artificialintelligenceact.eu)
- [2026-01] AI coding tools classify as limited/minimal risk under EU AI Act; not in Annex III high-risk categories (source: EU AI Act analysis)
- [2026-01] GPAI obligations: technical docs, training data summary, copyright compliance, output safeguards (source: artificialintelligenceact.eu)
- [2026-01] EU AI Act penalties: €35M/7% prohibited, €15M/3% obligations, €7.5M/1% misinformation (source: Article 99)
- [2026-01] EDPB Opinion 28/2024: AI models not automatically anonymous; legitimate interest requires 3-step test (source: edpb.europa.eu)
- [2026-01] Italian Garante fined OpenAI €15M Dec 2024 for ChatGPT GDPR violations (source: euronews)
- [2026-01] Colorado AI Act effective June 30 2026 (delayed from Feb 2026); California SB 53, Texas TRAIGA effective Jan 1 2026 (source: state legislatures)
- [2026-01] Illinois HB 3773: AI employment discrimination prohibition effective Jan 1 2026 (source: seyfarth.com)
- [2026-01] HIPAA AI requirements: final rule expected May 2026; AI tools with ePHI must comply (source: hipaajournal.com)
- [2026-01] PCI-DSS AI guidance: AI must not hold high-impact secrets, must use tokenization for cardholder data (source: pcisecuritystandards.org)
- [2026-01] FedRAMP AI prioritization Aug 2025; OpenAI, Google, Perplexity pursuing authorization (source: fedramp.gov)
- [2026-01] Executive Order 14365 (Dec 2025): federal AI preemption effort, but cannot override state law without Congress (source: whitehouse.gov)

### Module 8: Code Review and QA with AI Assistance (2026-01-26)

#### AI Code Review Tools
- Claude Code /code-review: 4 parallel agents (2 CLAUDE.md compliance Sonnet, 1 Opus bug-finder); confidence scores ≥80 default
- Claude Code /security-review: customizable via .claude/commands/security-review.md
- Codex @codex review: tag in PR comments; follows closest AGENTS.md; flags P0/P1 by default
- GitHub Copilot code review GA April 2025; 67% market share; supports GPT-5.1, Claude Opus 4.5, Gemini 3 Pro
- CodeRabbit: 2M+ repos, 13M+ PRs; 46% accuracy detecting runtime bugs
- Greptile: 82% catch rate benchmark leader (July 2025)
- Qodo: 15+ agentic workflows; named Visionary in 2025 Gartner Magic Quadrant

#### AI Code Quality Data
- AI PRs: 10.83 issues vs 6.45 human (1.7x more) - CodeRabbit Dec 2025
- Logic/correctness: 75% higher in AI code
- Security failures: 45% overall; Java 72%, Python 38%, JavaScript 43% - Veracode 2025
- Package hallucinations: 19.7% fictitious references - arXiv study
- Code duplication: up 4x with AI; churn rate 41% higher - GitClear 2025
- Only 3.8% developers have high confidence without human review - Qodo 2025

#### Test Generation
- 80% test coverage is optimal (30% bug density reduction, diminishing returns beyond)
- Diffblue: 20x productivity over Copilot; 250x faster than humans; 100% compile-and-pass rate
- Self-healing tests: 95% maintenance reduction (Mabl); tools: ACCELQ, Mabl, Katalon, Testsigma
- Meta mutation testing: 73% acceptance rate for AI-generated privacy tests; 571 test cases from 9,095 mutants
- Kent Beck 2025: TDD is "superpower" with AI; AI drafts 70% of happy-path tests

#### CI/CD and Quality Gates
- AI-powered SAST false positive reduction: Cycode 94%, Semgrep 98%, Endor Labs 92%
- Technical Debt Ratio healthy: <25%; warning: >40%
- METR paradox: developers believe 20% faster, actual measure 19% slower
- DORA 2025: AI amplifies both high performers' strengths AND struggling teams' dysfunctions
- 67% developers spend more time debugging AI vulnerabilities - Harness 2025

#### Adoption Metrics (2025)
- AI code review adoption: 14.8% (Jan) → 51.4% (Oct 2025)
- 90% of teams use AI in workflows (up from 61% in 2024)
- 25% of Google code is AI-assisted; 24% of global production code
- 41% of GitHub commits AI-assisted


- [2026-01] USENIX Security 2025 study: 19.7% of AI-generated package recommendations hallucinated; 205,474 unique fabricated names (source: usenix.org/publications/loginonline)
- [2026-01] Package hallucination rates: GPT-4 Turbo 3.59%, CodeLlama >33%, Gemini Pro 64.5%; commercial 5.2% vs open-source 21.7% (source: USENIX Security 2025)
- [2026-01] 43% of hallucinated packages repeat consistently = predictable attack surface for slopsquatting (source: USENIX Security 2025)
- [2026-01] PhantomRaven campaign: 126 malicious npm packages, 86k installs via AI hallucination exploitation (source: Koi Security)
- [2026-01] huggingface-cli proof-of-concept: 30k downloads in 3 months for researcher-published empty package (source: Lasso Security)
- [2026-01] Truffle Security: 12,000 live secrets in LLM training data from Common Crawl archives (source: trufflesecurity.com)
- [2026-01] GitGuardian: Copilot repos have 40% higher secret leakage rate; 33.2% valid secrets extractable from suggestions (source: gitguardian.com)
- [2026-01] GitClear 2025: 8x increase in 5+ line duplicated code blocks; copy-paste exceeds refactoring for first time (source: gitclear.com)
- [2026-01] GitClear churn: 7.9% code revised within 2 weeks in 2024 vs 3.1% in 2020 (+155% increase) (source: gitclear.com)
- [2026-01] Mutation testing: AI tests can achieve 100% coverage with only 4% mutation score (source: MutGen study)
- [2026-01] Qodo 2025: 60% of devs report AI missing context in test generation; tautological tests validate implementation not intent (source: qodo.ai)

- [2026-01] Kent Beck: TDD is "superpower" with AI agents; warns about agents deleting tests to pass (source: newsletter.pragmaticengineer.com/p/tdd-ai-agents-and-coding-with-kent)
- [2026-01] Kent Beck: AI agents are "unpredictable genies" - grant wishes in unexpected ways (source: tidyfirst.substack.com/p/augmented-coding-beyond-the-vibes)
- [2026-01] TDAID: 5-phase workflow (Plan-Red-Green-Refactor-Validate) for AI-assisted TDD (source: awesome-testing.com/2025/10/test-driven-ai-development-tdaid)
- [2026-01] TDG: Test-Driven Generation shifts developer to specifier role; chanwit/tdg plugin for Claude Code (source: github.com/chanwit/tdg)
- [2026-01] TDD Guard: Hook-based tool blocks implementation until tests exist (source: github.com/nizos/tdd-guard)
- [2026-01] TGen framework: 82.3% to 90.8% correctness improvement with test-driven prompts; MBPP 80.5% to 92.5% (source: arxiv.org/html/2402.13521v1)
- [2026-01] DORA 2025: "AI adoption has negative relationship with software delivery stability" without strong testing (source: dora.dev/research/2025/dora-report/)

## Module 9 Research (Working with Existing Codebases)

### Codebase Exploration with AI Agents

- [2026-01] 82% of developers report AI tools help learn new codebases faster (source: Stack Overflow 2025 Survey)
- [2026-01] 85% of developers use AI regularly; 62% rely on at least one AI coding assistant (source: JetBrains Survey 2025)
- [2026-01] Claude Code Explore subagent: three thoroughness levels (quick/medium/very thorough); powered by Haiku; read-only (source: Claude Code docs)
- [2026-01] "Explore, Plan, Code" framework: read files first, request plan, review before any code writing (source: codewithmukesh.com)
- [2026-01] @ symbol in Claude Code: quickly include files/directories with full content without waiting for reads (source: Claude Code docs)
- [2026-01] AI doesn't invent architecture - copies what it sees; mixed patterns in repo = mixed AI output (source: Anthropic engineering blog)
- [2026-01] Manager-intern analogy: agent does detailed work but requires guidance and occasional correction (source: missing.csail.mit.edu agentic coding)
- [2026-01] AI learns codebases like new team members: picks up naming conventions, preferred libraries, documentation style (source: Roblox engineering blog)
- [2026-01] AI can map dependencies across millions of lines in hours vs months manually (source: Thoughtworks Radar)
- [2026-01] GenAI translates "impenetrable legacy elements into simple English process descriptions in minutes" (source: BCG)

### CLAUDE.md and Documentation for Existing Projects

- [2026-01] CLAUDE.md added to every conversation by default; keep concise from context engineering standpoint (source: Anthropic engineering blog)
- [2026-01] Frontier LLMs follow ~150-200 instructions consistently; smaller models follow fewer (source: Anthropic research)
- [2026-01] Progressive disclosure pattern: tell Claude how to find information, not everything you could want it to know (source: Anthropic engineering blog)
- [2026-01] Self-correcting pattern: add AI mistakes to CLAUDE.md so it doesn't repeat them; transforms codebase to self-correcting organism (source: VentureBeat)
- [2026-01] WHY/WHAT/HOW framework for CLAUDE.md: purpose, function of parts, how to work on project (source: HumanLayer blog)
- [2026-01] Layered CLAUDE.md files: ~/.claude/CLAUDE.md (global), project root (team), subdirectory (module), .local.md (personal) (source: Claude Code docs)
- [2026-01] Tens of thousands of GitHub repos contain AI config files; no established structure yet (source: arXiv context engineering study)
- [2026-01] AGENTS.md: terminal commands, docs links, workflows, conventions, PR instructions, security considerations (source: Codex docs)

### Legacy System Modernization

- [2026-01] AI-assisted modernization accelerates timelines 40-50%; 40% cut in tech debt costs (source: McKinsey)
- [2026-01] Fujitsu: GenAI reduced timelines ~20%; agentic AI cut them by up to 50% (source: Fujitsu case study)
- [2026-01] AWS Transform: 1.5M lines/month migrated; 30% lower costs; 50% tech debt reduction (Thomson Reuters) (source: AWS blog)
- [2026-01] AWS Transform: customers analyzed 1.1 billion lines of code; saved 810,000+ hours of manual effort (source: AWS blog)
- [2026-01] GitHub Copilot AI agents: modernize legacy Java/.NET apps; 60-70% time reduction vs manual (source: DevOps.com)
- [2026-01] Sub-agents refactored 23 legacy files; 43% average cyclomatic complexity reduction; 67 reusable utilities; zero regressions (source: Tribe AI)
- [2026-01] 25% of engineering time/budget goes to managing tech debt; <half of orgs feel effective at it (source: Gartner)
- [2026-01] Unmanaged tech debt consumes 20-40% of development time (source: IDC)
- [2026-01] Continuous debt management pattern: code quality, tests, docs, dependency upgrades as always-on capabilities (source: Moderne)

### Safe Modification Strategies

- [2026-01] Phased approach for legacy code without tests: AI generates characterization tests → verify behavior → incremental refactoring (source: Coder blog)
- [2026-01] When experts define scope/constraints/criteria, AI compresses discovery/refactoring/testing; missing guardrails = amplified risk (source: BCG)
- [2026-01] "Fix everything" approach fails: AI loses context across large files, struggles with interconnections (source: Adam the Automator)
- [2026-01] AI-powered testing identifies 87% of critical defects in first 30% of test execution time (source: Parasoft)
- [2026-01] Predictive impact analysis: Augment agents auto-generate tests for blast radius of planned changes (source: Augment Code)
- [2026-01] Logic flaws increase sharply in AI-authored changes, especially async control flow and retry logic (source: Qodo enterprise study)
- [2026-01] 40-60% of RAG implementations fail to reach production: retrieval quality issues, governance gaps (source: enterprise surveys)

### Code Understanding Tool Capabilities

- [2026-01] GitHub Copilot semantic indexing: previously 5 min, now seconds (up to 60s max); available all tiers including free (source: GitHub changelog)
- [2026-01] Cursor: manual context with @ symbols; 10k-50k token practical context; embedding-based search (source: DataCamp)
- [2026-01] Windsurf: graph-driven semantic model; 200k token context via RAG; Fast Context 10x faster retrieval (source: AllAboutAI)
- [2026-01] Claude Context MCP: hybrid search (BM25 + dense vector) for semantic code search; reduces token consumption (source: Milvus blog)
- [2026-01] Google Code Wiki: launched late 2025; auto-scans codebases; regenerates docs on each change; codewiki.google (source: InfoQ)
- [2026-01] MCP donated to Linux Foundation Dec 2025; SDKs in Python/TypeScript/C#/Java/Rust; 2026 expands to images/video/audio (source: generect.com)

### Onboarding and Knowledge Transfer

- [2026-01] Organizations report 40-53% faster onboarding with AI documentation tools (source: AIHR blog)
- [2026-01] New hires fully productive 45% faster with AI onboarding (financial services case study) (source: SuperAGI)
- [2026-01] AI democratizes legacy knowledge: "eases reliance on veteran experts and improves onboarding onto modernized stack" (source: CreateQ)
- [2026-01] Understanding phase reduced from months to weeks through AI-assisted documentation (source: McKinsey)
- [2026-01] COBOL modernization: COBOL experts bring domain knowledge, modern devs fresh perspectives, AI brings pattern recognition at scale (source: Coder blog)
- [2026-01] Contrasting data: METR study shows AI increases completion time 19% for experienced devs on familiar repos (source: METR)

### Model Context Protocol (MCP) - Module 10 Research

**MCP Fundamentals:**
- [2026-01] MCP launched Nov 25, 2024 by Anthropic; solves M×N integration problem (M models × N tools = 1000s of integrations → client once + server once) (source: Anthropic blog)
- [2026-01] MCP uses JSON-RPC 2.0 over transports: stdio (local), HTTP+SSE (remote), WebSocket (in development via SEP-1288) (source: modelcontextprotocol.io)
- [2026-01] Three core primitives: Tools (executable actions), Resources (context data), Prompts (reusable templates); Sampling allows servers to request LLM completions (source: MCP spec)
- [2026-01] MCP is stateful protocol with persistent sessions; not stateless like REST APIs; supports dynamic capability discovery (source: various)
- [2026-01] Protocol version 2025-11-25 is current stable release (one-year anniversary); v2 SDKs expected Q1 2026 (source: MCP blog)

**Governance and Adoption:**
- [2026-01] MCP donated to Linux Foundation Dec 9, 2025; Agentic AI Foundation (AAIF) co-founded by Anthropic, Block, OpenAI (source: Linux Foundation)
- [2026-01] Major platform adoption: OpenAI (Mar 2025), Google Gemini 2.5 Pro, Microsoft Copilot Studio (source: various)
- [2026-01] Gartner predicts: 75% API gateway vendors and 50% iPaaS vendors will have MCP features by 2026 (source: K2View/Gartner)
- [2026-01] Ecosystem: 5,800+ MCP servers, 300+ clients; downloads from 100K (Nov 2024) to 8M+ (Apr 2025) (source: PulseMCP, MCP stats)
- [2026-01] Official MCP Registry at registry.modelcontextprotocol.io launched Sep 2025; API at v0.1 (source: MCP blog)

**Popular MCP Servers:**
- [2026-01] Playwright MCP server has 12K GitHub stars; enables browser automation via accessibility trees (source: GitHub)
- [2026-01] Database servers: DBHub by Bytebase supports PostgreSQL, MySQL, SQLite through single interface (source: GitHub)
- [2026-01] Official Atlassian Rovo MCP Server for Jira/Confluence/Compass with OAuth 2.1 (source: Atlassian)
- [2026-01] Azure MCP Server integrated into Visual Studio 2026; Azure Functions MCP support released Jan 2026 (source: Microsoft Learn)
- [2026-01] Active reference servers: Filesystem, Git, Memory, Sequential Thinking, Fetch, Time; many others archived (source: GitHub modelcontextprotocol/servers)

**Configuration and Setup:**
- [2026-01] Claude Code MCP: `claude mcp add --transport http <name> <url>`; config at ~/.claude.json (user) or .mcp.json (project) (source: Claude Code docs)
- [2026-01] Transport types: http (recommended remote), stdio (local subprocess), sse (deprecated) (source: Claude Code docs)
- [2026-01] MCP Tool Search activates automatically when tool descriptions exceed 10% of context window (source: Claude Code docs)
- [2026-01] Windows requires `cmd /c` wrapper for npx commands (source: MCP debugging docs)
- [2026-01] Critical logging rule: stdout is ONLY for JSON-RPC messages; all logs must go to stderr (source: MCP best practices)

**Security:**
- [2026-01] Most MCP servers deployed without basic auth or input validation; prompt injection, tool poisoning affect production (source: various security reports)
- [2026-01] Git MCP server had RCE vulnerability; reported Jun 2025, patched Dec 2025 (version 2025.12.18+) (source: security advisories)
- [2026-01] OAuth 2.1 with PKCE is mandatory standard for remote servers; state parameter validation required (source: MCP spec)
- [2026-01] Enterprise best practices: sandboxing (containers), network isolation, least privilege, input validation (source: RedHat, Datadog)
- [2026-01] Managed MCP config for enterprise: macOS at /Library/Application Support/ClaudeCode/managed-mcp.json (source: Claude Code docs)

**Building Custom Servers:**
- [2026-01] Official SDKs: Python, TypeScript (mature); Java, Kotlin, C#, Rust (community/newer) (source: GitHub modelcontextprotocol)
- [2026-01] MCP Inspector is primary debugging tool: `npx @modelcontextprotocol/inspector` (source: MCP docs)
- [2026-01] Build custom when: specialized internal systems, proprietary logic, security requirements (source: various)
- [2026-01] Monitoring targets: initialization >99.5%, graceful shutdown >95%, error rate <0.1% (source: observability guides)

**Enterprise Usage:**
- [2026-01] Bloomberg: MCP as organization-wide standard; reduced time-to-production from days to minutes (source: enterprise blogs)
- [2026-01] Block: company-wide rollout for legacy migration, unit test generation, dependency upgrades (source: Block blog)
- [2026-01] Amazon: most internal tools have MCP support; employees create agents for tickets, emails, wikis (source: various)
- [2026-01] MCP gateways emerging for centralized governance, authentication, and audit trails (source: enterprise tools)

## Module 11 Research (2026-01-26)

### Skills and Commands
- [2026-01] Skills follow Agent Skills open standard (agentskills.io); auto-discovered, structured capabilities (source: code.claude.com/docs/en/skills)
- [2026-01] Custom commands (.claude/commands/) and skills (.claude/skills/) unified - both create /command (source: code.claude.com/docs/en/skills)
- [2026-01] Skill name: max 64 chars, lowercase+hyphens, no reserved words (anthropic, claude) (source: platform.claude.com/docs)
- [2026-01] SKILL.md body under 500 lines; supporting files loaded on-demand (source: platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices)
- [2026-01] disable-model-invocation: true for destructive actions; context: fork for isolated subagent execution (source: code.claude.com/docs/en/skills)

### Hooks System
- [2026-01] Hooks guaranteed to run (unlike LLM instructions); exit code 2 blocks action (source: code.claude.com/docs/en/hooks-guide)
- [2026-01] PreToolUse can modify tool inputs since v2.0.10 (source: docs.claude.com/en/docs/claude-code/hooks)
- [2026-01] Hook events: PreToolUse, PostToolUse, PermissionRequest, UserPromptSubmit, Notification, Stop, SubagentStop, PreCompact, Setup, SessionStart, SessionEnd (source: code.claude.com/docs/en/hooks-guide)
- [2026-01] JSON hook output: {"continue": bool, "stopReason": str, "suppressOutput": bool, "systemMessage": str, "modifiedInput": obj} (source: docs.claude.com)

### Multi-Agent Orchestration
- [2026-01] Git worktrees enable isolated contexts; each agent gets fresh 200K context window (source: nrmitchi.com, medium.com/@mabd.dev)
- [2026-01] Cursor 2.0 enables up to 8 concurrent agents with git worktrees (source: cursor.com/docs/configuration/worktrees)
- [2026-01] AgentCoder framework (Programmer, Test Designer, Test Executor) achieves 91.5% pass@1 with GPT-4 (source: arxiv.org/html/2312.13010v3)
- [2026-01] Claude-Flow: leading orchestration platform with 108 agents, 15 orchestrators, 129 skills (source: github.com/ruvnet/claude-flow)
- [2026-01] Enterprise adoption: 57% have agents in production; 86% deploy for production code (source: claude.com/blog/how-enterprises-are-building-ai-agents-in-2026)

### CI/CD Integration
- [2026-01] GitHub Copilot Coding Agent: async cloud agent in GitHub Actions; draft PR protection; Copilot Enterprise/Pro+ only (source: github.blog)
- [2026-01] Codex GitHub Action (openai/codex-action@v1): auto-installs Codex, runs codex exec (source: developers.openai.com/codex/github-action/)
- [2026-01] codex exec for non-interactive batch mode; progress to stderr, results to stdout (source: developers.openai.com/codex/noninteractive/)
- [2026-01] --full-auto = --sandbox workspace-write --ask-for-approval on-request (source: developers.openai.com/codex/cli/reference/)

### Error Handling and Monitoring
- [2026-01] Agent failure modes: cascading failures, non-deterministic output, hallucinated facts (source: galileo.ai/blog/agent-failure-modes-guide)
- [2026-01] AI code 1.7x more defects; 322% spike in privilege escalation paths (source: Apiiro research via qodo.ai)
- [2026-01] Quality gates for AI code: 80% coverage (vs 70% human), 3% duplication (vs 5% human), 0 new violations (source: qodo.ai/reports/state-of-ai-code-quality/)
- [2026-01] OpenTelemetry semantic conventions for AI agents standardize tracing across frameworks (source: opentelemetry.io/blog/2025/ai-agent-observability/)
- [2026-01] Bounded autonomy: allow independence on predictable outcomes, require humans for high risk (source: claude.com/blog/how-enterprises-are-building-ai-agents-in-2026)

### Agent Limitations and Judgment (Module 12 Research)

**Task Success Rates:**
- [2026-01] GitHub study of 33,596 agent PRs: documentation 84%, CI/build 74-79%, bug fixes 64%, performance 55%, refactoring/tests 50% (source: arxiv.org/html/2601.15195)
- [2026-01] CodeFlash: 90% of AI-suggested optimizations incorrect or no benefit; 62% had incorrect behavior (source: codeflash.ai/blog-posts/llms-struggle-to-write-performant-code)
- [2026-01] SWE-bench reality gap: 70%+ on cleaned, only 23% on realistic, 14-17% on private codebases (source: arxiv.org/pdf/2509.16941)
- [2026-01] 20-step workflow at 95% per-step = only 36% end-to-end success (source: pragmaticcoders.com/resources/ai-agent-statistics)

**PR Failure Taxonomy:**
- [2026-01] Agent PR failures: 38% reviewer abandonment, 27% duplicates, 17% CI failures, 3% incorrect (source: arxiv.org/html/2601.15195)
- [2026-01] Silent failures: removed safety checks, fake output matching expected format (source: spectrum.ieee.org/ai-coding-degrades)
- [2026-01] PR merge rates: overall 71.48%, Claude Code 59.04%, Codex 82.59% (source: arxiv.org/html/2601.15195)

**Confidence Calibration:**
- [2026-01] CMU research: AI overconfident even when wrong; humans adjust expectations, LLMs don't (source: cmu.edu/dietrich/news/2025/july/trent-cash-ai-overconfidence.html)
- [2026-01] OpenAI: "Language models hallucinate because training rewards guessing over acknowledging uncertainty" (source: openai.com/index/why-language-models-hallucinate/)
- [2026-01] METR study: developers expected +24% speed, actual -19% slower, still believed +20% faster (source: metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- [2026-01] Stack Overflow 2025: 46% distrust AI (up from 31% in 2024), only 3% highly trust (source: survey.stackoverflow.co/2025/ai)

**Tacit Knowledge Gap:**
- [2026-01] The session reset problem: every invocation starts like a new hire (source: blog.thepete.net/blog/2025/05/22/why-your-ai-coding-assistant-keeps-doing-it-wrong)
- [2026-01] Tacit knowledge as strategic bottleneck: tribal knowledge, historical context, organizational dynamics (source: medium.com/@shashwatabhattacharjee9)
- [2026-01] Enterprise codebases too vast; knowledge fragmented across docs and expertise (source: arxiv.org/html/2508.11126v1)

**Workflow Integration:**
- [2026-01] Boris Cherny's workflow: Plan mode, 5 local + 5-10 remote sessions, CLAUDE.md for mistakes (source: infoq.com/news/2026/01/claude-code-creator-workflow/)
- [2026-01] Spec-first pattern: brainstorm → spec.md → prompt plan → sequential execution (source: addyosmani.com/blog/ai-coding-workflow/)
- [2026-01] JetBrains 2025: 90% of developers save 1+ hour/week, 20% save 8+ hours/week (source: blog.jetbrains.com/research/2025/10/state-of-developer-ecosystem-2025/)
- [2026-01] High-value tasks: test generation 40-60% faster, documentation 60-80% less effort (source: graphite.com/guides/adopting-ai-tools-development-workflow)

**Habit Formation:**
- [2026-01] Skill atrophy warning: senior engineer forgetting basic syntax after heavy AI usage (source: medium.com/@martin.jordanovski)
- [2026-01] Golden rule: AI for "how", you decide "what" and "why" (source: freecodecamp.org/news/how-to-become-an-expert-in-ai-assisted-coding)
- [2026-01] Adoption health: 30-40% weekly usage healthy, <20% warning sign (source: coder.com/blog/inside-ai-adoption)

**Tool Evolution:**
- [2026-01] Claude Code shipped 176 updates in 2025 (source: github.com/anthropics/claude-code/blob/main/CHANGELOG.md)
- [2026-01] MCP: 97M+ monthly SDK downloads; donated to Linux Foundation's AAIF (source: guptadeepak.com/mcp-enterprise-guide)
- [2026-01] SWE-bench Pro (Jan 2026): Claude Opus 4.5 45.89%, GPT-5 High 41.78% (source: scale.com/leaderboard/swe_bench_pro_public)
- [2026-01] 85% of developers regularly use AI tools by end of 2025 (source: technologyreview.com/2025/12/15/1128352/rise-of-ai-coding-developers-2026/)

**Future Directions:**
- [2026-01] Deloitte: 75% of companies will invest in agentic AI by end of 2026 (source: machinelearningmastery.com/7-agentic-ai-trends-to-watch-in-2026/)
- [2026-01] Gartner: 40% of enterprise apps will embed agents by 2026 (up from <5% in 2025) (source: thenewstack.io/5-key-trends-shaping-agentic-development-in-2026/)
- [2026-01] Market growth: $7.8B to $52B by 2030 (source: machinelearningmastery.com)
- [2026-01] "Vibe coding" named Collins Dictionary Word of the Year 2025 (source: wikipedia.org/wiki/Vibe_coding)
- [2026-01] Balanced architecture recommendation: ~90% deterministic, ~10% agentic (source: thenewstack.io)
