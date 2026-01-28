---
title: "Session transition patterns"
module: 2
page: 12
section: "2.4"
topic: "Recognizing context degradation; handoff summaries; starting fresh vs continuing; parallel session management"
---

## Session transition patterns

Extended sessions eventually require transitions either to fresh context or to parallel workstreams.
The previous sections established session management commands and multi-turn strategies.
This section addresses the practical patterns for recognizing when transitions are needed and executing them cleanly.

### Recognizing context degradation

Context degradation is gradual before becoming sudden.
Early recognition enables proactive management rather than reactive recovery.

**Observable symptoms:**

The agent begins cycling through the same suggestions repeatedly, unable to integrate new information.
Responses become generic where they were previously specific.
Earlier decisions get contradicted or forgotten entirely.
The agent makes up file names, APIs, or patterns that do not exist in the codebase.
Explicit instructions fail to stick corrections work momentarily, then old patterns return.

These symptoms reflect the "lost in the middle" phenomenon discussed in earlier sections.
As context accumulates, information positioned between the beginning and end receives less attention.
The agent may remember initial project context and recent exchanges while losing track of intermediate decisions.

**Technical indicators:**

Claude Code provides direct visibility into context state.
The `/context` command displays a visual representation of token usage.
As the indicator approaches 90% capacity, degradation risk increases.
Auto-compaction triggers at approximately 95%, but performance typically degrades before that threshold.

The 80% guideline reflects this reality: meaningful quality degradation begins before technical limits are reached.
Proactive management at 70-80% capacity prevents the subtle errors that accumulate when operating near limits.

**Context poisoning:**

Distinct from gradual degradation, context poisoning occurs when errors or confabulations enter the conversation and propagate.
The agent references incorrect information in subsequent turns, compounding the initial mistake.

Signs of poisoning:

- The agent repeatedly references a non-existent file or function
- Debugging suggestions point to problems that do not exist
- The same incorrect pattern appears across multiple files
- Corrections produce acknowledgment but no behavioral change

Poisoned context requires more aggressive intervention than gradual degradation.
The `/clear` command removes the poisoned history; continuing with poisoned context compounds problems.

### Handoff summaries

Capturing session value before transitions converts ephemeral conversation into durable context.

**The handoff document:**

Before ending a productive session, request a structured summary:

```text
Write a handoff summary for another engineer who will continue this work.
Include:
- Goal and current progress
- Key decisions made and their rationale
- Files modified and why
- What approaches failed (so they don't repeat them)
- Open questions and next steps
```

The request for failed approaches is often the most valuable component.
New sessions tend to repeat unsuccessful patterns unless explicitly warned.
Documenting what did not work prevents wasted iteration.

**Handoff template:**

```markdown
# Session Handoff

## Goal
[The intended outcome]

## Current Progress
- [x] Completed: Authentication middleware implemented
- [ ] In progress: Rate limiting integration
- [ ] Pending: Token refresh endpoint

## Key Decisions
- JWT with RS256 signing (not HS256) for production security
- Refresh tokens stored in Redis with 7-day TTL
- Rate limiting at 10 requests/minute on refresh endpoint

## Files Modified
- src/middleware/auth.ts - New JWT validation middleware
- src/routes/auth.ts - Login and refresh endpoints
- src/config/redis.ts - Connection configuration

## What Did Not Work
- Initial attempt with HS256 failed security review
- Storing tokens in PostgreSQL caused latency issues

## Open Questions
- Should token blacklist use Redis SET or SORTED SET?
- Clarify rate limit behavior for authenticated vs anonymous requests

## Next Steps
1. Complete rate limiting integration
2. Add token blacklist for logout
3. Write integration tests
```

This structure transfers maximum context in minimum tokens.
A complete handoff typically requires 500-800 words, compared to the 10,000+ tokens that would be needed to replay the full conversation.

**Persisting to CLAUDE.md:**

Decisions that will matter across multiple sessions belong in documentation, not handoffs.
After completing significant work, update CLAUDE.md with:

- New patterns established
- Gotchas discovered
- Commands that should always run
- Architectural decisions made

This promotes ephemeral session learnings into persistent project knowledge.

### Starting fresh versus continuing

The decision to continue or restart depends on context quality, not just context quantity.

**Decision framework:**

| Condition | Action |
|-----------|--------|
| Task complete, context clean | Commit and continue |
| Task complete, context cluttered | Commit, clear, fresh start |
| Task incomplete, context clean | Continue |
| Task incomplete, context degraded | Handoff, clear, resume with summary |
| Context poisoned | Clear immediately, start fresh |

**When to continue:**

Sessions where accumulated context remains accurate and relevant support continuation.
Multi-step implementations that build on established decisions benefit from continuity.
If the agent demonstrates memory of earlier decisions without prompting, context quality is sufficient.

**When to start fresh:**

Topic switches warrant fresh starts.
Context accumulated while debugging authentication will not help with implementing a new feature.
The overhead of recreation is lower than the cost of irrelevant history.

Extended debugging sessions are particularly prone to context degradation.
Failed attempts, error messages, and dead-end explorations consume capacity without providing value.
After three failed approaches to the same problem, consider starting fresh with a different strategy rather than continuing in compromised context.

The presence of correction patterns in recent history signals potential problems.
If the conversation shows repeated "no, not that do this instead" exchanges, accumulated confusion may be hampering progress.

**Compact versus clear:**

The `/compact` command preserves a summary of context while freeing space.
Use it when:

- Context contains decisions that should survive
- Work will continue on the same task
- A complete restart would require extensive recreation

The `/clear` command removes all history.
Use it when:

- Switching to unrelated work
- Context has become poisoned
- Starting with a handoff summary provides sufficient context

### Parallel session management

Running multiple agent sessions enables throughput that exceeds single-threaded work.
This approach requires careful orchestration to capture benefits without creating chaos.

**Git worktrees for isolation:**

Each agent session requires exclusive file access.
Git worktrees provide isolated working directories from a single repository.

```bash
# Create worktree with feature branch
git worktree add ../project-auth-feature -b feat/auth

# Navigate to worktree
cd ../project-auth-feature

# Start Claude Code session
claude

# Clean up when done
git worktree remove ../project-auth-feature
```

Each worktree has independent file state.
Changes in one worktree do not affect others until explicitly merged.
The shared git history enables coordination while isolation prevents conflicts.

**Parallel session workflow:**

1. Create worktrees for independent features
2. Start sessions in separate terminal windows or tabs
3. Work interleaved when one session runs tests, switch to another
4. Merge completed work back to the main branch
5. Remove worktrees after merging

This pattern works for genuinely independent tasks.
Features that touch overlapping files create merge conflicts that may exceed the productivity gains.
Plan task boundaries to minimize overlap.

**Notification and monitoring:**

iTerm2 and similar terminals support notifications when sessions require input.
Configure alerts for bell characters so completed operations announce themselves.

With notifications enabled, the developer can focus on one session while remaining aware of others.
Context switching only when needed reduces cognitive overhead.

**Optimal parallelization:**

Practitioner experience suggests 3-5 parallel sessions typically outperforms higher numbers.
The merge complexity and context-switching overhead of managing 8-10 sessions often exceeds the throughput benefits.

Boris Cherny's workflow of 5 terminal sessions plus additional browser sessions works because he matches task complexity to session type.
Quick tasks run in lightweight sessions; complex work gets dedicated attention.
The parallelization strategy matches the nature of the work.

**Subagents for investigation:**

When the main session needs information that requires extensive exploration, delegate to subagents rather than consuming main context.
Subagents return condensed results summaries and key findings rather than full investigation histories.

This approach achieves parallelization without the overhead of worktree management.
The main session continues with its focused context while subagents explore.

### The transition execution

Clean transitions require deliberate execution.

**Pre-transition checklist:**

1. Commit any in-progress work (even partial implementations to a feature branch)
2. Generate handoff summary if work will continue
3. Update CLAUDE.md with persistent learnings
4. Run `/compact` if preserving some context, `/clear` if starting completely fresh

**Post-transition verification:**

After starting a fresh session or loading a handoff:

1. Verify the agent understands current state ("What do we have so far?")
2. Confirm understanding of next steps ("What should we do next?")
3. Check for any context gaps ("What questions do you have before proceeding?")

This verification catches misunderstandings before they compound into wasted effort.

**The continuous improvement loop:**

Session transitions offer natural reflection points.
After each transition:

- Did the handoff capture necessary context?
- Did the fresh session perform better than the degraded one?
- Should any decisions move into CLAUDE.md for permanence?
- Were parallel sessions actually independent, or did overlap cause problems?

These questions feed improvements back into workflow design, making each session more effective than the last.

### Module conclusion

The agent mental model established across this module provides the foundation for productive Agentic Software Development.
Understanding how agents perceive codebases, the practical reality of context windows, and the essential role of project documentation transforms the developer from user to collaborator.

Configuration through CLAUDE.md and AGENTS.md files, combined with settings management and conversation strategies, creates the conditions for effective agent work.
Session lifecycle awareness from initiation through degradation to transition enables sustained productivity across extended projects.

These fundamentals prepare for the next phase: context engineering, where the abstract understanding of agent perception becomes practical technique for structuring information that produces superior outcomes.
