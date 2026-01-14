---
title: "Multi-turn conversation strategies"
module: 2
page: 11
section: "2.4"
topic: "Plan mode usage; building context through dialogue; strategic resets; the Boris Cherny workflow"
---

## Multi-turn conversation strategies

Single-turn interactions suffice for simple tasks.
Complex development work requires extended dialogue—multiple exchanges that build toward sophisticated outcomes.
Multi-turn strategies determine whether extended sessions produce compounding value or accumulating confusion.

### Plan mode for structured discovery

Plan mode separates research and planning from execution.
The agent can observe, analyze, and propose—but cannot modify files or run commands.
This constraint transforms interaction from trial-and-error into deliberate design.

**Accessing plan mode:**

```bash
# Start new session in plan mode
claude --permission-mode plan

# Toggle within session (cycle: Normal → Auto-Accept → Plan)
# Press Shift+Tab twice
```

The mode indicator appears in the upper right of the Claude Code interface.
Toggle back to normal or auto-accept mode when ready to execute.

**What plan mode enables:**

- Reading files across the codebase
- Searching with Glob and Grep tools
- Fetching web content for reference
- Analyzing architecture and dependencies
- Generating implementation plans

**What plan mode prevents:**

- Creating, modifying, or deleting files
- Executing shell commands
- Making any changes to system state

The read-only constraint is enforced through instruction-following rather than technical sandboxing.
Modern models comply reliably with explicit constraints, making this appropriate for most development workflows.

**When to use plan mode:**

| Scenario | Benefit |
|----------|---------|
| Complex features with unclear requirements | Discovery phase reveals scope and dependencies |
| Architectural decisions | Safe exploration before commitment |
| Multi-file changes with unclear impact | Mapping dependencies without risk |
| Unfamiliar codebases | Building understanding before modification |
| High-stakes changes | Planning reduces errors in execution |

**When to skip plan mode:**

- Single-file, obvious changes
- Clear scope with known solution
- Quick experiments and iterations
- Middle of active development where momentum matters

Many experienced practitioners now use plan mode almost exclusively when starting new features.
The planning phase produces structured output—typically a `plan.md` file—with task breakdown, dependencies, and execution order.
Review and adjust the plan, then toggle to edit mode for execution.

### Building context through dialogue

Extended conversations build context incrementally.
Each turn adds to shared understanding: files read, decisions made, corrections applied, patterns established.
Strategic conversation design extracts maximum value from this accumulation.

**The research-plan-implement pattern:**

Rather than jumping to code generation, structure conversations in phases:

1. **Research phase:** Direct the agent to read relevant files without writing code yet
2. **Planning phase:** Request a plan for the implementation approach
3. **Verification phase:** Ask clarifying questions and refine the plan
4. **Implementation phase:** Execute the agreed approach
5. **Validation phase:** Run tests and verify behavior

This sequence front-loads understanding, reducing corrections later.
Anthropic's engineering guidance explicitly recommends this pattern: read files first, plan second, code third.

**Progressive refinement:**

Start with high-level requests, then refine based on responses.
Each refinement adds context and constraints.

```text
Turn 1: "Add user authentication to the API"
Turn 2: "Use JWT tokens with RS256 signing, not HS256"
Turn 3: "Store refresh tokens in Redis, not the database"
Turn 4: "Add rate limiting on the token refresh endpoint—10 requests per minute"
```

This progression builds a clear specification through dialogue.
The agent accumulates requirements across turns, producing a more complete implementation than a single prompt could specify.

**Subagent delegation:**

For large investigative tasks, delegate to subagents rather than consuming main context space.

```text
"Use a subagent to analyze all authentication-related files and summarize the current approach before we add the new feature"
```

Subagents operate in isolated context, returning only relevant findings.
This preserves main conversation capacity for implementation details.

### Strategic context resets

Context resets are not failures—they are tools.
Strategic resets maintain quality across extended work.

**Signals that a reset is needed:**

- Agent suggestions become nonsensical or repetitive
- Corrections fail to stick—the agent reverts to old patterns
- Tool calls no longer correspond to requests
- Quality noticeably declines compared to session start
- Error messages and debugging attempts fill the context

The principle of compounding contextual error explains why resets work: as conversations accumulate failed attempts, error messages, and correction prompts, the noise-to-signal ratio increases.
Each additional turn is less likely to succeed.
Resetting clears the noise.

**Productive reset patterns:**

**Commit-and-clear:** After completing a task and committing code, clear the context before the next task.
The git history preserves decisions; the fresh context improves next-task quality.

**Summarize-and-restart:** Before clearing, ask the agent to summarize decisions made, changes implemented, and outstanding issues.
Start the new session with this summary as initial context.

```text
"Write a session summary including: 1) architectural decisions made, 2) files modified and why, 3) open questions or remaining work. Format as a handoff document for another engineer."
```

**Selective continuation:** Some decisions should survive resets; others should not.
Architectural patterns, coding conventions, and project constraints belong in CLAUDE.md where they persist across sessions.
Task-specific exploration belongs in conversation and resets with it.

**The 80% guideline:** Research indicates performance degrades significantly as context windows fill.
Resetting before reaching 80% of practical capacity (approximately 160k tokens for Claude Code) maintains quality headroom.

### The Boris Cherny workflow

Boris Cherny, creator of Claude Code, publicly shared his workflow in late 2025.
The approach demonstrates multi-turn strategies at scale.

**Parallel session management:**

Cherny runs five Claude Code sessions in parallel, numbered 1-5 in terminal tabs.
Additionally, he maintains 5-10 sessions on claude.ai/code through the browser interface.
System notifications alert him when sessions require input.

This parallelization treats AI capacity as distributed compute.
Rather than working linearly, he queues work across sessions and context-switches when value is ready.

**Plan mode as default:**

"If my goal is to write a Pull Request, I will use Plan mode, and go back and forth with Claude until I like its plan. From there, I switch into auto-accept edits mode and Claude can usually 1-shot it. A good plan is really important!"

The pattern: plan collaboratively, then execute with minimal intervention.
Planning reduces the iteration cost of execution.

**Model selection:**

Cherny uses Opus 4.5 with thinking enabled for all work, despite it being larger and slower than Sonnet.

"A wrong fast answer is slower than a right slow answer."

The reasoning: optimizing for total iteration cost, not single-response speed.
The bottleneck is developer time spent correcting mistakes, not token generation speed.
Paying the compute cost upfront avoids the correction cost later.

**Verification as force multiplier:**

"Give Claude a way to verify its work. If Claude has that feedback loop, it will 2-3x the quality of the final result."

Verification methods vary by domain: running test suites, executing builds, browser automation for UI work, simulator testing for mobile.
The key is objective feedback that the agent can act on, rather than relying solely on developer review.

**Shared memory through CLAUDE.md:**

The Claude Code team maintains a single CLAUDE.md file in their repository at approximately 2,500 tokens.

"Anytime we see Claude do something incorrectly we add it to the CLAUDE.md, so Claude knows not to do it next time."

This transforms the codebase into a self-correcting system.
Mistakes become rules; the same error rarely occurs twice.
Team members tag `@claude` in code reviews to capture learnings as part of the PR workflow.

**Slash commands for repetition:**

Cherny uses slash commands for every frequent workflow.
The command `/commit-push-pr` runs dozens of times daily, automating git operations that would otherwise interrupt flow.
Commands live in `.claude/commands/` and are checked into version control for team consistency.

### Dialogue patterns that work

Certain conversation patterns consistently produce better outcomes.

**Explicit thinking requests:**

For complex decisions, request extended thinking.
Phrases like "think carefully about this" or "reason through the tradeoffs" trigger more deliberate processing.
The agent spends more compute on reasoning before responding.

**One issue per turn:**

Bundling multiple unrelated issues in a single prompt creates confusion about priorities.
Separate turns for separate concerns produce cleaner responses.

**Showing rather than telling:**

When corrections fail to stick, provide examples.

```text
Instead of: "Use more descriptive variable names"

Try: "Variable naming should follow this pattern:
- getUserById not getUser
- calculateOrderTotal not calc
- isAuthenticated not auth
Rename variables in the current file to match."
```

Concrete examples constrain interpretation more effectively than abstract instructions.

**Test-driven specification:**

Ask for tests based on expected input/output before implementation.
Explicitly state the TDD approach so the agent avoids placeholder implementations.
Tests then serve as specifications for implementation.

### Conversation anti-patterns

Some patterns consistently degrade outcomes.

**The specification creep spiral:** Adding requirements incrementally without consolidating creates confusion.
After several refinements, pause to summarize the complete specification before continuing.

**The debugging death spiral:** Extended debugging sessions accumulate failed attempts that bias future suggestions.
If three attempts fail, reset with a fresh approach rather than continuing in poisoned context.

**The everything prompt:** Attempting to specify every detail in a single massive prompt overwhelms processing.
Break complex requests into conversational turns that build incrementally.

**The context hoarder:** Continuing sessions indefinitely hoping to preserve useful context trades theoretical value for real quality degradation.
Reset liberally; recreating needed context is cheaper than operating in degraded conditions.

### Session continuity across tools

Multi-turn strategies extend beyond individual tools.

**Claude Code to Codex handoff:** For tasks better suited to Codex's sandboxed execution, export requirements from Claude Code planning and import them as Codex task specifications.
The planning benefits of extended dialogue transfer even when execution moves to a different tool.

**Documentation as persistent memory:** Decisions that matter beyond the current session belong in files, not conversation.
Update CLAUDE.md, AGENTS.md, or architecture documentation during sessions so learnings persist.

**Commit messages as context:** Well-written commit messages become context for future sessions.
Agents reading git history inherit understanding from past work.

Multi-turn conversation strategies transform agent interaction from isolated requests into continuous collaboration.
The final section addresses session transitions—recognizing when to reset, executing handoffs cleanly, and managing parallel work streams.
