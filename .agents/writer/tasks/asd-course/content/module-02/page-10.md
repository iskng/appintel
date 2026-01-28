---
title: "Conversation as collaboration"
module: 2
page: 10
section: "2.4"
topic: "Session management; the feedback loop; when to provide context vs let agents explore"
---

## The collaborative nature of agent interaction

Configuration files and project documentation establish the foundation, but productive agent work unfolds through conversation.
The interaction between developer and agent is not command-and-response it resembles collaboration between colleagues where both parties contribute to outcomes.
Understanding this collaborative dynamic transforms how developers approach agent work.

The conversation itself is a medium with properties that affect results.
Sessions accumulate context, which degrades over time.
Feedback loops shape agent behavior across turns.
Decisions about when to provide information versus when to let the agent discover it affect both efficiency and accuracy.

### Session lifecycle

Agent sessions have distinct phases that require different management strategies.

**Session initiation** establishes the working context.
Claude Code loads CLAUDE.md files automatically and reads recent conversation history if continuing a previous session.
Codex scans for AGENTS.md files walking from repository root to current directory.
Both tools start with a baseline understanding of the project before processing the first prompt.

**Active conversation** builds shared understanding through turns.
Each exchange adds to context: code files read, commands executed, decisions made, corrections applied.
This accumulation is both asset and liability valuable context enables sophisticated multi-step work, but irrelevant history consumes capacity and can distract the agent.

**Session degradation** occurs as context windows fill.
The "lost in the middle" effect means information positioned between the beginning and end of context receives less attention.
Long sessions accumulate contradictory instructions, superseded decisions, and resolved problems that continue to influence agent behavior.
Performance degradation is gradual, then sudden accuracy may decline slowly before collapsing when compaction triggers.

**Session termination** can be intentional or forced.
Intentional resets preserve momentum by capturing decisions and continuing in a fresh context.
Forced termination from compaction or session timeout risks losing ephemeral context that was never documented.

### Session commands

Claude Code provides explicit session management through commands and flags.

**Continuing sessions** loads the most recent conversation:

```bash
# Resume most recent conversation in current directory
claude -c
claude --continue
```

The continue flag restores full context: messages, code changes, and checkpoint history.
Session state is directory-scoped continuing in different directories loads different histories.

**Resuming specific sessions** uses session IDs:

```bash
# Resume by session ID
claude -r abc123
claude --resume abc123

# Interactive session picker
claude --resume
```

Session IDs appear in session output and in the `~/.claude/sessions` directory.
Partial ID matches work when unambiguous.

**Clearing context** resets the current session:

```text
/clear
```

This wipes conversation history while maintaining the session.
The agent loses memory of what was discussed but retains access to the codebase.
Clearing is appropriate when switching topics within a session or when accumulated context becomes counterproductive.

**Compacting context** summarizes history:

```text
/compact
```

Rather than clearing completely, compaction produces a summary of the session and preloads it as new context.
Architectural decisions, unresolved issues, and key implementation details survive in compressed form.
Manual compaction is preferable to waiting for automatic compaction choosing when to compress provides control over what survives.

**Rewinding sessions** restores previous states:

```text
/rewind
```

Or press Escape twice to access the checkpoint menu.
Rewind offers three options: restore conversation only (keep code changes), restore code only (keep conversation context), or restore both to a previous checkpoint.
This enables safe experimentation try an approach, and if it fails, roll back cleanly.

### The feedback loop

Agent interaction follows an iterative pattern where each response invites refinement.
Understanding this loop prevents common frustrations.

The basic pattern: **request → response → evaluation → feedback → refined response**.

Effective feedback is specific.
"This is wrong" provides no actionable information.
"The authentication middleware should run before the rate limiter, not after check the order in routes/api.ts" gives the agent exactly what it needs to correct course.

**Successful corrections** typically share characteristics:

- Include the file path and location of the problem
- Describe both what is wrong and what should happen instead
- Provide context for why the change matters
- Keep scope focused on one issue at a time

**Ineffective corrections** tend to be vague or bundled:

- "Fix the bugs" without specifying which behaviors are incorrect
- "Make it better" without criteria for improvement
- Multiple unrelated issues in a single prompt, creating confusion about priorities

Verification loops multiply feedback effectiveness.
Rather than reviewing generated code manually, instruct the agent to run tests, execute the build, or check specific behaviors.
When the agent can verify its own work, it catches errors before human review.

Boris Cherny, creator of Claude Code, emphasizes this pattern: "Give Claude a way to verify its work. If Claude has that feedback loop, it will 2-3x the quality of the final result."
Verification transforms subjective assessment into objective testing.

### Context provision strategies

A persistent question in agent interaction: should you provide context upfront, or let the agent discover what it needs?

**Upfront context** accelerates initial responses but risks overwhelming the agent or including irrelevant information.
Front-loading works well for stable project knowledge architecture patterns, coding conventions, key file locations.
CLAUDE.md and AGENTS.md serve this purpose, providing persistent context without consuming conversational space.

**Autonomous exploration** lets the agent navigate the codebase using its search and read tools.
This approach suits discovery tasks where relevant files are not known in advance, or when the codebase is large enough that loading everything upfront is impractical.
Exploration adds latency but produces targeted context.

**Hybrid strategies** combine both approaches.
Load stable project context through documentation files.
Let the agent explore for task-specific information.
Use subagents for investigation to preserve main context space.

The research supports this hybrid approach.
Anthropic's guidance emphasizes that "most effective agents retrieve some data up front for speed, then pursue autonomous exploration at discretion."
Neither extreme everything upfront or nothing upfront optimizes outcomes.

Practical heuristics:

| Scenario | Strategy |
|----------|----------|
| Small, stable project | Front-load context via CLAUDE.md |
| Large monorepo | Let agent explore with search tools |
| Unclear requirements | Use Plan mode for discovery first |
| Multi-file changes | Pre-load related files for better cross-referencing |
| Production systems | Hybrid with light preload and just-in-time discovery |

### When to reset versus continue

Session continuation is not always beneficial.
Knowing when to start fresh protects productivity.

**Continue the session when:**

- Working on the same feature or related tasks
- Building on established context and prior decisions
- Maintaining momentum on multi-step work
- The context contains accurate, relevant information

**Start fresh when:**

- Completing a task and moving to unrelated work
- Context window fills with outdated or irrelevant history
- The agent starts "forgetting" instructions or reverting to corrected patterns
- Debugging sessions have accumulated failed approaches that bias future attempts
- Context utilization exceeds roughly 80% of practical limits

The 80% guideline reflects empirical observation: performance degrades disproportionately as context windows fill.
Reserving headroom for reasoning and response generation maintains quality.

### Session transition technique

When ending productive sessions, capture value before clearing:

1. Ask the agent to summarize key decisions, implementation details, and open questions
2. Copy the summary to a scratchpad file or directly into the new session
3. Clear or exit the session
4. Start fresh with the summary as initial context

A useful prompt for handoffs: "Write a summary of our session including all decisions made, changes implemented, and open issues. Another engineer will pick this up."

This technique converts ephemeral conversation context into durable documentation while providing warm-start context for continuation.

### Codex task management

Codex approaches sessions differently through its task-based model.
Each task runs in an isolated sandbox preloaded with repository content.
Tasks complete independently, producing reviewable results that can be merged or discarded.

Task isolation means context does not accumulate across tasks.
Each new task starts from repository state plus AGENTS.md context, without conversational history.
This design trades continuity for consistency every task sees a clean environment.

For sustained work, Codex supports task continuation through explicit task IDs and result review.
The developer reviews completed task results, merges wanted changes, and initiates follow-up tasks that build on the updated repository.

The philosophical difference: Claude Code treats sessions as extended collaborations; Codex treats tasks as discrete units of work.
Both approaches are valid for different workflows.
Long exploratory sessions favor Claude Code's model; batched independent tasks favor Codex's isolation.

Understanding conversation as collaboration with lifecycle awareness, feedback discipline, and strategic context management transforms agent interaction from frustrating command-issuing to productive partnership.
The next section examines multi-turn strategies that build on these foundations for complex, extended work.
