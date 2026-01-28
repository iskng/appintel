---
title: "AGENTS.md and Cross-Tool Conventions"
module: 2
page: 7
section: "2.2"
topic: "The industry standard emerging across 60k+ repos; Codex configuration; portability across tools"
---

## The emergence of AGENTS.md

The previous section examined CLAUDE.md as Claude Code's mechanism for persistent project context.
This approach works well for teams standardized on a single tool, but development teams increasingly use multiple AI coding agents across their workflows.
One developer might prefer Claude Code for architecture work while another uses Cursor for rapid iteration.
A team might use GitHub Copilot for inline completion while deploying Codex for autonomous background tasks.

This proliferation created a fragmentation problem.
By early 2025, projects needed separate configuration files for each tool.
Claude Code required `CLAUDE.md`, Cursor used `.cursorrules`, and GitHub Copilot expected `.github/copilot-instructions.md`.
Maintaining these files in sync became a burden, and inconsistencies led to different agents producing contradictory outputs from the same codebase.

AGENTS.md emerged as the solution: a vendor-neutral, cross-tool standard for providing project context to AI coding agents.
The specification was formalized through collaboration between OpenAI, Google, Sourcegraph, and others in mid-2025.
By December 2025, the Linux Foundation announced the Agentic AI Foundation (AAIF) to steward AGENTS.md alongside other interoperability standards.
The founding members including Anthropic, AWS, Google, Microsoft, and OpenAI signaled broad industry consensus on the need for standardization.

As of January 2026, over 60,000 open-source repositories include AGENTS.md files.
More than 25 AI coding tools support the format natively, including Codex, Cursor, Cline, GitHub Copilot, Google Jules, and Gemini CLI.

## How AGENTS.md works

AGENTS.md is a plain Markdown file placed at the repository root.
There is no required schema, no JSON configuration, and no proprietary syntax just natural language instructions in standard Markdown format.
This simplicity is intentional: the file should be readable by humans and useful to agents without parsing complexity.

### File discovery and hierarchy

Tools supporting AGENTS.md follow a hierarchical discovery pattern similar to CLAUDE.md.
When Codex starts a session, it constructs an instruction chain by walking from the repository root down to the current working directory:

1. **Global scope**: `~/.codex/AGENTS.override.md` (if present), otherwise `~/.codex/AGENTS.md`
2. **Repository root**: `/repo/AGENTS.md`
3. **Subdirectories**: `/repo/src/AGENTS.md`, then `/repo/src/services/AGENTS.md`

Files are concatenated in order, joined with blank lines.
Instructions in closer files (nearer to the current directory) take precedence when guidance conflicts.
This enables monorepos to have repository-wide conventions at the root with package-specific overrides in subdirectories.

OpenAI's own Codex repository contains 88 AGENTS.md files, one at the root and others in specific packages, demonstrating this nested pattern at scale.

### The override mechanism

AGENTS.md includes a feature absent from CLAUDE.md: the `AGENTS.override.md` file.
In any directory, if both files exist, the override file replaces not supplements the standard file for that location.

This mechanism handles temporary situations:
- Release freezes requiring stricter change controls
- Incident response requiring specific protocols
- Team rotations requiring different contact information

When the situation resolves, deleting the override file restores normal guidance without editing the canonical AGENTS.md.

### Recommended content

Analysis of over 2,500 repositories reveals six sections that appear consistently in effective AGENTS.md files:

| Section | Purpose | Example |
|---------|---------|---------|
| Commands | Build, test, and deployment with exact flags | `npm test -- --coverage --bail` |
| Testing | Test frameworks, coverage requirements | "Use vitest; maintain 80% coverage" |
| Architecture | Project structure, key directories | "src/api/ handles all REST endpoints" |
| Code style | Formatting, naming, design patterns | "Use functional components with hooks" |
| Git workflow | Commit format, branch naming | "feat(scope): description format" |
| Boundaries | Always do, ask first, never do | "Never modify vendor/ or generated/" |

The boundaries section deserves particular attention.
Effective AGENTS.md files define three tiers of agent authority:

```markdown
## Boundaries

### Always do
- Run tests before committing
- Update related documentation when modifying APIs
- Use TypeScript strict mode

### Ask first
- Modifying configuration files
- Adding new dependencies
- Changes affecting multiple packages

### Never do
- Commit secrets or credentials
- Modify files in vendor/ or generated/
- Delete database migration files
```

This three-tier structure transforms ambiguous situations into explicit decisions.
Rather than hoping the agent makes the right judgment call, the file specifies where autonomy is appropriate and where human review is required.

## AGENTS.md versus CLAUDE.md

The two formats serve similar purposes but reflect different design philosophies and adoption contexts.

### Technical comparison

| Aspect | AGENTS.md | CLAUDE.md |
|--------|-----------|-----------|
| Governance | Linux Foundation (AAIF) | Anthropic |
| Tool support | 25+ tools natively | Claude Code only |
| Override mechanism | AGENTS.override.md | Not available |
| Size limit | Configurable (default 32 KiB) | No hard limit |
| Fallback filenames | Configurable | Fixed |
| Adoption | 60,000+ repositories | Claude Code users |

### Philosophical differences

AGENTS.md emphasizes operational guidance how to build, test, and validate changes.
The specification describes it as an "execution playbook."

CLAUDE.md emphasizes contextual behavior how to reason about the codebase, what patterns to follow, what mistakes to avoid.
It functions more as a behavioral guide than a procedure manual.

In practice, content overlaps significantly.
The distinction matters most when deciding what to prioritize given limited token budgets.

### Current interoperability status

Claude Code does not natively support AGENTS.md as of January 2026.
An open feature request exists on the Claude Code repository, and the community has developed workarounds.

The simplest approach references AGENTS.md from within CLAUDE.md:

```markdown
# CLAUDE.md

@AGENTS.md

## Claude-specific additions

Additional guidance specific to Claude Code workflows...
```

The `@` import syntax loads AGENTS.md content at session start, making it available to Claude Code while maintaining a single source of truth for cross-tool conventions.

Alternatively, symbolic links provide filesystem-level unification:

```bash
# Create AGENTS.md as canonical source
ln -s AGENTS.md CLAUDE.md
ln -s AGENTS.md .cursorrules
ln -s AGENTS.md .github/copilot-instructions.md
```

This approach ensures all tools read identical content without manual synchronization.

## Codex configuration beyond AGENTS.md

While AGENTS.md provides project-level guidance, Codex supports additional configuration through `~/.codex/config.toml`.

```toml
# ~/.codex/config.toml

# Alternative filenames when AGENTS.md is missing
project_doc_fallback_filenames = ["CLAUDE.md", "TEAM_GUIDE.md", ".agents.md"]

# Maximum combined size of all instruction files (default: 32 KiB)
project_doc_max_bytes = 65536
```

The `project_doc_fallback_filenames` setting enables gradual migration.
Teams with existing CLAUDE.md files can add it to the fallback list, allowing Codex to use their current documentation during transition.

The `project_doc_max_bytes` setting prevents instruction bloat.
When combined content exceeds this limit, loading stops encouraging concise documentation.

When Codex behaves unexpectedly, check `~/.codex/log/codex-tui.log` to verify which instruction files were loaded.
Common issues include unexpected override files, size limit truncation, or fallback filenames loading outdated content.

## Choosing a portability strategy

Projects using multiple AI coding tools face a choice: consolidate on AGENTS.md or maintain tool-specific files.

**Consolidation** works best for small teams using one or two tools.
Use AGENTS.md as the canonical source and create minimal shims (like the `@AGENTS.md` import in CLAUDE.md) for tools requiring specific filenames.
This approach minimizes maintenance burden and ensures consistency.

**Tool-specific files** make sense when tools genuinely benefit from different guidance.
AGENTS.md can hold shared conventions while CLAUDE.md contains Claude-specific patterns for extended reasoning.
The tradeoff is higher maintenance burden and risk of drift between files.

The deciding factor is whether tool-specific content actually improves outcomes.
Generic instructions that apply equally to all tools belong in the shared AGENTS.md.
Only guidance that leverages unique agent capabilities warrants separate maintenance.

The next section examines Claude Code's settings architecture in detail, covering the configuration files, permission modes, and automation hooks that shape how the agent operates within your development environment.
