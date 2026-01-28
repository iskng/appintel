---
title: "Configuring Claude Code"
module: 2
page: 8
section: "2.3"
topic: "Settings files hierarchy; permission modes; hooks for automation"
---

## Settings beyond CLAUDE.md

CLAUDE.md provides project-level guidance what to build, how to test, what conventions to follow.
But Claude Code's behavior extends beyond project instructions into configuration that controls how the agent operates: what permissions it requests, what actions it can take automatically, and what automation hooks trigger during its lifecycle.

These settings live in JSON configuration files separate from CLAUDE.md.
Understanding this distinction matters: CLAUDE.md shapes *what* the agent does, while settings files shape *how* it does it.
A CLAUDE.md might say "always run tests before committing," but a settings file determines whether the agent asks permission before executing those tests.

### The settings hierarchy

Claude Code reads settings from multiple locations, with higher-priority sources overriding lower ones.
This hierarchy enables organizations to enforce policies while allowing teams and individuals to customize their experience.

| Priority | Location | Scope |
|----------|----------|-------|
| 1 (Highest) | System managed-settings.json | Enterprise-wide enforcement |
| 2 | `.claude/settings.json` | Project (shared with team) |
| 3 | `~/.claude/settings.json` | User (all projects) |
| 4 (Lowest) | `.claude/settings.local.json` | Local overrides (not committed) |

System-level managed settings live in protected locations that require administrative access:

- **macOS**: `/Library/Application Support/ClaudeCode/managed-settings.json`
- **Linux/WSL**: `/etc/claude-code/managed-settings.json`
- **Windows**: `C:\ProgramData\ClaudeCode\managed-settings.json`

Settings at this level cannot be overridden.
Security teams use managed settings to enforce boundaries that individual developers cannot circumvent blocking access to credential files, restricting dangerous commands, or disabling MCP servers entirely.

Project settings in `.claude/settings.json` check into source control, ensuring the entire team shares the same configuration.
This is where teams encode agreed-upon permission patterns: which test commands run without prompting, which directories remain off-limits, what automation hooks apply.

User settings in `~/.claude/settings.json` apply across all projects.
Personal preferences like default permission mode or global tool restrictions belong here.

Local settings in `.claude/settings.local.json` override project settings for individual machines.
Claude Code automatically adds this file to `.gitignore` when created.
Use local settings for temporary permission grants during debugging or machine-specific customizations that should not affect teammates.

### Permission modes

Claude Code operates in one of four permission modes that control agent autonomy.
The mode determines when the agent pauses for human approval versus proceeding autonomously.

**Default mode** prompts for permission on first use of each tool.
After approving a specific operation like running `npm test` subsequent identical operations proceed without asking.
This mode balances safety with workflow fluidity, avoiding repeated prompts for common operations while requiring explicit approval for novel actions.

**AcceptEdits mode** auto-accepts file modifications.
The agent can read, write, and edit files without prompting.
It still asks permission for potentially destructive operations like shell commands.
This mode accelerates refactoring work where the agent needs to touch many files, but maintains guardrails around execution.

**Plan mode** restricts the agent to read-only operations.
The agent can analyze files, search codebases, and develop plans, but cannot modify files or execute commands.
This mode is invaluable for architecture review, impact analysis, and developing implementation strategies before granting execution permission.

**BypassPermissions mode** auto-accepts all operations.
This mode is dangerous it can cause data loss, execute arbitrary commands, and make irreversible changes.
Reserve it for hardened container environments or fully isolated development sandboxes.
The `disableBypassPermissionsMode: "disable"` setting prevents even users with full access from entering this mode.

Cycling through modes during a session uses Shift+Tab, moving from Default → AcceptEdits → Plan.
Starting a session in a specific mode uses the `--permission-mode` flag:

```bash
claude --permission-mode plan
```

### Configuring permissions

Beyond mode selection, settings files specify granular permission rules through allow and deny patterns.
These patterns use glob-style matching for commands and file paths.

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

Allow rules grant automatic permission for matching operations.
The `Bash(npm run test:*)` pattern permits any test command without prompting `npm run test:unit`, `npm run test:integration`, or any other test variant.

Deny rules block operations entirely.
Unlike allow rules which skip prompts, deny rules prevent execution even if explicitly requested.
The patterns above block network commands via curl and prevent access to environment and secrets files.

Deny rules take precedence over allow rules when both match.
This enables broad allows with specific carve-outs: "allow all Bash commands except those involving credentials."

The pattern syntax follows tool names with optional argument matchers:
- `Write` matches all write operations
- `Write(*.py)` matches Python file writes
- `Bash(npm *)` matches npm commands
- `Read(**/config/*)` matches config files in any directory

### Hooks for automation

Hooks are user-defined shell commands that execute at lifecycle events.
Unlike CLAUDE.md instructions that guide agent decision-making, hooks provide deterministic control they always execute regardless of whether the agent "decides" to run them.

Claude Code supports six hook events:

| Event | When it fires | Can block |
|-------|---------------|-----------|
| PreToolUse | Before tool execution | Yes (exit code 2) |
| PostToolUse | After tool completion | No |
| PermissionRequest | When permission is requested | No |
| Stop | When agent stops responding | No |
| SubagentStop | When subagent completes | No |
| SessionEnd | When session terminates | No |

Hooks configure in settings files:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "npx prettier --write \"$file\""
          }
        ]
      }
    ]
  }
}
```

This PostToolUse hook runs Prettier after any file edit or write, ensuring consistent formatting without relying on the agent to remember to format.
The matcher syntax filters which tools trigger the hook this one fires for Edit or Write operations but ignores Bash or Read.

**PreToolUse hooks** can block operations by exiting with code 2.
The stderr from a blocking hook feeds back to the agent, explaining why the operation was rejected:

```bash
#!/bin/bash
# ~/.claude/hooks/block-sensitive-files.sh

file_path=$(jq -r '.tool_input.file_path' < /dev/stdin)

if [[ "$file_path" =~ \.(env|pem|key)$ ]]; then
  echo "Error: Cannot modify sensitive file: $file_path" >&2
  exit 2
fi

exit 0
```

Starting with version 2.0.10, PreToolUse hooks can also modify tool inputs.
By outputting JSON with an `updatedInput` field, hooks can transform dangerous commands into safer equivalents converting `rm -rf` to `rm -i`, or adding missing flags to commands.

**PostToolUse hooks** excel at deterministic post-processing.
Common applications include:
- Auto-formatting code after writes
- Running linters to catch immediate issues
- Generating documentation from modified files
- Syncing changes to external systems

### Practical configuration patterns

**Team-shared project settings** belong in `.claude/settings.json`:

```json
{
  "permissions": {
    "allow": [
      "Bash(npm run *)",
      "Bash(pnpm *)",
      "Bash(git status)",
      "Bash(git diff *)"
    ],
    "deny": [
      "Bash(git push *)",
      "Read(.env*)"
    ]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write(*.ts)|Write(*.tsx)|Edit",
        "hooks": [{"type": "command", "command": "npx prettier --write \"$file\""}]
      }
    ]
  }
}
```

This configuration allows build and test commands while blocking pushes and credential access.
The PostToolUse hook ensures TypeScript files are always formatted.

**User-level defaults** in `~/.claude/settings.json` might set a preferred permission mode:

```json
{
  "permissionMode": "acceptEdits",
  "disableBypassPermissionsMode": "disable"
}
```

**Enterprise enforcement** combines managed-settings.json for hard security boundaries with enterprise CLAUDE.md for organizational guidance.
The settings file blocks dangerous operations; the CLAUDE.md file explains preferred practices.

The `/permissions` command shows current settings, and `/hooks` provides an interactive interface for managing hook configuration.
When behavior seems incorrect, these commands reveal the active configuration affecting the session.

The next section examines Codex configuration, which follows similar principles with different mechanics config.toml instead of settings.json, sandbox modes instead of permission modes, and AGENTS.md as the primary instruction mechanism.
