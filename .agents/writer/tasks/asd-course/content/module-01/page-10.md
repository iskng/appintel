---
title: "First Claude Code Session"
module: 1
page: 10
section: "1.4"
topic: "Starting a session, basic interaction patterns, understanding the feedback loop"
---

## Starting a session

With installation and authentication complete, launching Claude Code is straightforward.
Navigate to a project directory and run:

```bash
cd ~/projects/myapp
claude
```

Alternatively, seed the session with an initial prompt:

```bash
claude "explain what this project does"
```

Claude Code reads the project structure, any `CLAUDE.md` files, and relevant source files to build context.
The first interaction often takes a few seconds as the agent indexes the codebase.

### Basic interaction patterns

Effective first sessions follow a predictable rhythm: explore, then act.
Before requesting changes, ask Claude to read and understand the relevant code:

```text
> read the authentication module and explain how sessions are managed
```

Once context is established, request specific changes:

```text
> add a logout endpoint that invalidates the current session
```

This two-step pattern understand first, modify second produces better results than jumping directly to implementation requests.

### The feedback loop

Claude Code operates in continuous cycles: gather context, take action, verify results, correct errors.
When implementing a feature, the agent reads files, writes code, runs tests, and iterates based on failures.
Each cycle adds information and refines the solution.

The developer's role in this loop is directorial.
Provide clear objectives, let the agent iterate, and intervene when it drifts off course.
Press `Escape` to interrupt mid-execution and preserve context for redirection.

Use `/clear` between unrelated tasks to reset conversation history.
This prevents context pollution accumulated irrelevant information that degrades agent performance.
A fresh context often produces better results than extending an overloaded session.
