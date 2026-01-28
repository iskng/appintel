---
title: "How Agents Navigate and Search Codebases"
module: 2
page: 1
section: "2.1"
topic: "Codebase exploration tools and patterns"
---

## How agents navigate and search codebases

Understanding how agents perceive your project is fundamental to effective ASD.
Agents cannot see your codebase the way developers do.
They navigate through specific tools that read files, search patterns, and traverse directories each with distinct strengths and constraints.

### Claude Code's navigation toolkit

Claude Code provides three primary tools for codebase exploration, plus directory listing through Bash.

**Glob** performs fast file pattern matching.
Given a pattern like `**/*.ts` or `src/components/**/*.tsx`, Glob returns matching file paths sorted by modification time.
The tool works efficiently at any codebase size and supports standard glob syntax including wildcards, character classes, and brace expansion.

```bash
# Common Glob patterns
**/*.ts           # All TypeScript files
src/**/*.test.js  # Test files in src
*.{json,yaml}     # Config files in current directory
```

**Grep** searches file contents using ripgrep.
It supports regular expressions, file type filtering, and context display around matches.
The default output mode returns file paths containing matches; switching to content mode shows the matching lines with optional surrounding context.

```bash
# Grep examples
pattern: "function authenticate"    # Find function definitions
pattern: "TODO|FIXME", -n: true    # Find markers with line numbers
pattern: "handleError", type: "ts"  # Scope to TypeScript files
```

A critical distinction: Claude Code explicitly uses these dedicated tools rather than raw shell commands.
The instruction "ALWAYS use Grep for search tasks; NEVER invoke grep or rg as a Bash command" appears in Claude Code's internal configuration.
This ensures consistent behavior and proper permission handling across operating systems.

**Read** retrieves file contents with a 2,000-line default and 25,000-token maximum.
For files exceeding these limits, the tool supports offset and limit parameters for targeted reading.
Read handles not just code but also images (displayed visually), PDFs (processed page by page), and Jupyter notebooks (all cells with outputs).

Directory listing happens through controlled Bash commands.
When the agent needs to see folder structure, it runs `ls` through the Bash tool with appropriate constraints.
The output is typically formatted as a tree structure, and Claude Code's permission system can restrict which directories the agent may list.

### The Explore sub-agent

For complex codebase questions, Claude Code deploys a specialized **Explore sub-agent**.
This read-only agent uses Glob, Grep, Read, and limited Bash commands to investigate codebases without making changes.

The Explore agent operates with fresh context it does not inherit the main conversation's history.
After completing its investigation, it returns a summary to the main agent.
This architecture prevents context pollution: the main agent receives distilled findings rather than raw search results that would consume valuable tokens.

Developers can specify thoroughness levels: quick for straightforward file lookups, medium for moderate exploration, or very thorough for comprehensive analysis across multiple locations.

### Codex's sandbox approach

Codex takes a fundamentally different approach to file access, operating within OS-level sandboxes rather than application-level tool abstractions.

Three sandbox modes control access:

| Mode | Read Access | Write Access | Network |
|:-----|:------------|:-------------|:--------|
| read-only | All files | None | Blocked |
| workspace-write | All files | Current directory | Blocked |
| danger-full-access | All files | All directories | Allowed |

The default `workspace-write` mode permits reading any file but restricts writes to the current working directory and explicitly allowed paths.
Notably, `.git/` and `.codex/` directories remain read-only even in workspace-write mode explaining why git commit operations require explicit approval.

These constraints are enforced at the operating system level.
On macOS, Codex uses Seatbelt profiles via `sandbox-exec`.
On Linux, it combines Landlock (filesystem access control) with seccomp (syscall filtering).
This defense-in-depth approach provides stronger isolation than application-level controls alone.

For file searching, Codex prefers ripgrep (`rg`) for performance.
Unlike Claude Code's dedicated Grep tool, Codex invokes ripgrep directly when available, falling back to alternatives like `find` when necessary.
The configuration respects `.gitignore` by default, automatically filtering build artifacts and `node_modules`.

### Agentic exploration patterns

Both tools employ similar high-level strategies for navigating unfamiliar code.

**Just-in-time retrieval** loads files on demand rather than pre-indexing the entire codebase.
Agents maintain lightweight references file paths, search queries, directory names and dynamically load content as tasks require.
This keeps context focused and current, though it trades speed for accuracy.

**Iterative refinement** characterizes effective agent search behavior.
An agent might begin with a broad search for "humanReadable", discover the actual naming convention is "toReadableText", scope subsequent searches to relevant directories (avoiding `node_modules`), and progressively narrow to specific line ranges.
Each search informs the next.

**Progressive disclosure** organizes information in layers.
CLAUDE.md and AGENTS.md files provide always-present project context.
Directory structures and file naming conventions offer implicit cues.
Detailed implementation knowledge loads only when specific files are read.
This hierarchy prevents context window saturation while ensuring agents have access to relevant information.

### Practical implications

Several patterns emerge from understanding how agents navigate code.

File and folder naming matters more than documentation alone.
Agents infer meaning from names like `AuthenticationService.ts` or `handlePaymentError.js` before reading content.
Explicit, descriptive naming reduces agent confusion.

Project organization affects exploration efficiency.
Agents navigating flat directories with hundreds of files spend more tokens than those working with logical hierarchies.
Standard conventions components in `src/components`, tests in `tests/` help agents locate relevant code faster.

Search-friendly code practices benefit agent navigation.
Consistent function naming, clear error messages, and distinctive identifiers make grep-based exploration more effective.
The agent searching for "authentication failed" benefits from error messages that use that exact phrase.

These are not style preferences.
They directly impact how effectively agents can understand and modify code.
The next section examines context windows in practice including why larger windows do not automatically translate to better agent understanding.
