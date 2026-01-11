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

The progression of AI coding assistance:
1. **Autocomplete** (TabNine, early Copilot) - single-line suggestions
2. **Code completion** (Copilot) - multi-line context-aware suggestions
3. **Chat-based assistance** (ChatGPT, Claude chat) - conversational code help
4. **Agentic coding** (Claude Code, Codex, Cursor) - autonomous multi-step development

Key differentiator for agentic tools: ability to read codebase, execute commands, iterate on solutions.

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
