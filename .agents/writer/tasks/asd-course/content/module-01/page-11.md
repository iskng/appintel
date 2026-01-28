---
title: "First Codex Session"
module: 1
page: 11
section: "1.4"
topic: "Launching Codex, understanding modes, first task execution"
---

## Starting a session

Starting a Codex session follows a similar pattern to Claude Code.
Navigate to your project directory and run:

```bash
cd ~/projects/myapp
codex
```

This opens a full-screen terminal UI a distinct visual style from Claude Code's inline interface.
Alternatively, pass an initial prompt directly:

```bash
codex "explain this codebase to me"
```

Codex reads your project structure, analyzes relevant files, and presents its understanding in the terminal.

### Understanding the three modes

Codex operates in three approval modes that control agent autonomy:

**Suggest mode** (`--suggest`) requires approval for every action.
The agent shows proposed file edits and commands, prompting `"Allow? [y/N/e/a]"` before proceeding.
This mode is appropriate when learning the tool or working in sensitive codebases.

**Auto-edit mode** (`--auto-edit`) allows automatic file modifications within the working directory but still prompts before running shell commands.
This balances speed with safety for active development.

**Full-auto mode** (`--full-auto`) handles everything autonomously file edits, command execution, and iteration.
Reserve this for well-defined tasks in isolated environments or under version control.

Switch modes mid-session using the `/approvals` slash command.

### First task execution

A productive first session follows this pattern:

```bash
codex --suggest "add input validation to the login function"
```

Codex reads the relevant files, proposes a diff showing exact changes, and waits for approval.
Pressing `y` applies the change; `e` opens an editor to modify the proposal; `N` rejects it.

> **Tip:** Create a Git commit before experimenting with auto modes.
> This provides an easy revert path if results are unexpected.

The interaction is more transactional than Claude Code's conversational flow.
Codex presents discrete actions for approval rather than extended dialogue a design reflecting its sandbox-first security philosophy.
