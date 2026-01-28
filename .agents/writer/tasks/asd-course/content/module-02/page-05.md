---
title: "CLAUDE.md Structure and Purpose"
module: 2
page: 5
section: "2.2"
topic: "File location, hierarchy, instruction limits, and token budget awareness"
---

## The anatomy of CLAUDE.md

CLAUDE.md is the primary mechanism for persistent agent memory in Claude Code.
Unlike conversation history that accumulates and eventually compacts, CLAUDE.md contents load at the start of every session, providing consistent instructions regardless of how many times the agent resets.
This persistence makes it the most reliable way to encode project-specific knowledge that should survive across sessions.

The file works through a simple mechanism: Claude Code reads CLAUDE.md contents and injects them into the system context before processing any user requests.
This means every interaction from simple file reads to complex refactoring tasks begins with the same baseline understanding of project conventions, commands, and constraints.
The agent treats these instructions as immutable system rules with higher precedence than user-provided guidance during the conversation.

Understanding how to structure this file effectively requires understanding three interconnected concerns: where files live in the hierarchy, how many instructions agents can reliably follow, and how token consumption affects session performance.

### File locations and hierarchy

Claude Code implements a four-level hierarchical memory system.
Files higher in the hierarchy take precedence over those below, allowing enterprise policies to override project settings, and project settings to override individual preferences.

| Priority | Type | Location | Purpose |
|----------|------|----------|---------|
| 1 (Highest) | Enterprise policy | System paths (see below) | Organization-wide instructions |
| 2 | Project memory | `./CLAUDE.md` or `./.claude/CLAUDE.md` | Team-shared project instructions |
| 3 | Project rules | `./.claude/rules/*.md` | Modular topic-specific rules |
| 4 (Lowest) | User memory | `~/.claude/CLAUDE.md` | Personal preferences across all projects |

Enterprise CLAUDE.md files live in system-protected locations:

- **macOS**: `/Library/Application Support/ClaudeCode/CLAUDE.md`
- **Linux/WSL**: `/etc/claude-code/CLAUDE.md`
- **Windows**: `C:\Program Files\ClaudeCode\CLAUDE.md`

Project files sit in the repository root or the `.claude/` directory.
Either location works; the `.claude/` directory approach keeps agent configuration visually separated from project documentation.
Local personal overrides use `CLAUDE.local.md`, which Claude Code automatically adds to `.gitignore` to prevent accidental commits of personal preferences.

### How files load

Claude Code discovers memory files by traversing upward from the current working directory toward the filesystem root.
Every `CLAUDE.md` and `CLAUDE.local.md` file encountered during this traversal loads into context.
This means working in a subdirectory of a monorepo still loads the root-level CLAUDE.md.

CLAUDE.md files nested in child directories follow a different pattern: they load on-demand when the agent reads files in those subtrees.
For monorepos, this enables targeted instructions:

```text
project/
├── CLAUDE.md                    # Loads at startup
├── packages/
│   ├── api/
│   │   └── CLAUDE.md            # Loads when working in api/
│   └── web/
│       └── CLAUDE.md            # Loads when working in web/
```

This hierarchical loading prevents overwhelming sessions with irrelevant context.
An agent working on API changes does not need frontend-specific conventions consuming token budget.

### The instruction limit problem

Agents cannot follow unlimited instructions.
Research from the IFScale benchmark demonstrates that frontier models exhibit performance degradation as instruction density increases.
Most models show a "cognitive saturation zone" around 150-200 instructions where reliability begins declining.

At higher instruction counts, degradation patterns diverge by model type:

- **Reasoning models** (like Claude with extended thinking) maintain near-perfect performance until a critical threshold, then show rising variance
- **Standard models** exhibit linear decay each additional instruction slightly reduces adherence to all instructions
- **Older models** collapse exponentially, dropping from reasonable accuracy to near-random behavior

Claude Code's system prompt already contains approximately 50 instructions governing core behavior.
This leaves roughly 100-150 instructions of reliable capacity for CLAUDE.md content.
Exceeding this budget does not cause immediate failure, but creates unpredictable instruction-following: the agent may adhere to early instructions while ignoring middle content, or apply rules inconsistently across sessions.

> **Caution:** Instruction limits apply to instruction count, not token count.
> A 500-token file with 200 bullet-point rules will perform worse than a 1000-token file with 50 well-crafted paragraphs.
> Density matters more than length.

### Token budget awareness

Every token in CLAUDE.md consumes context budget on every interaction.
Unlike conversation history that can be cleared or compacted, CLAUDE.md overhead persists throughout the session.

A typical breakdown of context usage at session start:

| Component | Approximate tokens | Percentage of 200k window |
|-----------|-------------------|---------------------------|
| System prompt | ~3,200 | 1.6% |
| System tools | ~11,600 | 5.8% |
| Memory files (CLAUDE.md) | ~750 | 0.4% |
| **Total baseline** | **~15,500** | **7.8%** |

This baseline exists before any conversation begins.
Each additional word in CLAUDE.md compounds across every subsequent interaction.
A 2,000-token CLAUDE.md file roughly 1,500 words would more than double the memory component of context usage.

The problem intensifies with long sessions.
When context approaches capacity and Claude Code triggers auto-compaction, CLAUDE.md content survives while conversation history gets summarized.
This is the intended behavior: persistent rules should remain stable.
But it also means bloated CLAUDE.md files continue consuming capacity even after compaction reduces everything else.

Practitioners recommend keeping CLAUDE.md under 300 lines, with 60 lines or fewer as an optimal target.
Boris Cherny, who created Claude Code, maintains a team CLAUDE.md of approximately 2,500 tokens brief enough to stay effective while comprehensive enough to encode team conventions.

### The import mechanism

CLAUDE.md files can import additional content using `@path/to/file` syntax:

```markdown
# Project overview
See @README.md for full project description.

# API documentation
See @docs/api-reference.md for endpoint specifications.

# Code standards
@~/.claude/code-standards.md
```

Imports support relative paths, absolute paths, and home directory expansion with `~`.
The system follows imports recursively with a maximum depth of five hops, preventing infinite loops from circular references.

> **Note:** Import syntax is not evaluated inside code blocks.
> A reference like `@path/to/file` within triple backticks remains literal text.

Imports provide a mechanism for modular configuration without loading everything upfront.
A CLAUDE.md file can reference detailed API documentation, allowing the agent to pull that context only when working on API-related tasks.
This preserves token budget while maintaining access to comprehensive documentation when needed.

The `/memory` command shows currently loaded memory files and their import chains, useful for debugging when instructions seem to be ignored.

### Enterprise configuration

Organizations deploying Claude Code across teams can enforce policies through managed settings.
The managed-settings.json file lives in protected system locations:

- **macOS**: `/Library/Application Support/ClaudeCode/managed-settings.json`
- **Linux/WSL**: `/etc/claude-code/managed-settings.json`
- **Windows**: `C:\ProgramData\ClaudeCode\managed-settings.json`

Managed settings cannot be overridden by user or project configuration.
Security teams can deny specific file reads, restrict available tools, control MCP server access, and enforce permission boundaries that individual developers cannot circumvent.

```json
{
  "permissions": {
    "deny": ["Read(**/.env)", "Read(**/secrets/*)"]
  },
  "allowedTools": ["Bash", "Read", "Write", "Edit"],
  "allowUserMcpServers": false
}
```

Enterprise CLAUDE.md complements managed settings.
Where managed-settings.json enforces hard security boundaries, enterprise CLAUDE.md provides organizational guidance: coding standards, documentation requirements, review processes.
Both mechanisms deploy through standard MDM, Group Policy, or configuration management tools.

### Checking what loaded

Two commands help verify memory configuration:

- `/memory` displays all loaded memory files and allows editing them directly
- `/context` shows current token usage breakdown, including how much CLAUDE.md content contributes

When instructions appear to be ignored, these commands reveal common issues: a file in an unexpected location not loading, imports failing silently, or memory content consuming more tokens than expected.

Understanding the hierarchy, respecting instruction limits, and monitoring token consumption provides the foundation for effective CLAUDE.md files.
The next section examines what content belongs in these files and equally important, what does not.
