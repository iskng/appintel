---
title: "Exercise: Your First Agent Session"
module: 1
type: "exercise"
duration: "15-30 minutes"
repository: "https://github.com/piuccio/cowsay"
---

## Objective

Set up both Claude Code and Codex, then use each to add a simple feature to a small CLI tool.
Compare how each agent approaches the same task.

## Repository

**cowsay** - A JavaScript implementation of the classic talking cow generator.

```bash
git clone https://github.com/piuccio/cowsay.git
cd cowsay
npm install
```

Verify the installation works:

```bash
npx cowsay "Hello, world!"
```

## Task

Add a new command-line flag `--shout` that converts the input text to uppercase before displaying it.

Expected behavior:

```bash
npx cowsay --shout "hello world"
```

Should output the cow saying "HELLO WORLD" instead of "hello world".

## Part 1: Using Claude Code

1. Open a terminal in the `cowsay` directory
2. Start Claude Code: `claude`
3. Ask Claude Code to add the `--shout` flag
4. Observe how the agent explores the codebase
5. Review the changes before accepting
6. Test the feature

Record which files Claude Code examined, whether it asked clarifying questions, and how it approached the implementation.

## Part 2: Using Codex

1. Open a new terminal in the same directory (or reset changes first—see Troubleshooting)
2. Start Codex: `codex`
3. Give Codex the same task
4. Observe how Codex approaches the implementation
5. Review and test the changes

Note any differences in approach, file exploration, or implementation strategy.

## Success Criteria

- [ ] Both tools are installed and authenticated
- [ ] The `--shout` flag works correctly with both implementations
- [ ] You can articulate at least one difference in how each tool approached the task

## Reflection Questions

1. Which tool explored more of the codebase before making changes?
2. Did either tool ask clarifying questions, or did both proceed directly to implementation?
3. How did the implementations differ (if at all)?
4. Which workflow felt more natural for this type of task?

## Troubleshooting

**Claude Code not found:** Ensure installation completed with `claude --version`.
Run `curl -fsSL https://claude.ai/install.sh | bash` if needed.

**Codex not found:** Install with `npm install -g @openai/codex` or `brew install codex`.

**Authentication errors:** Both tools require API keys or subscription authentication.
Run `/status` in Claude Code or check Codex configuration.

**Git reset between tests:** To compare implementations fairly, reset changes between tools:

```bash
git checkout .
git clean -fd
```
