---
title: "Context Windows in Practice"
module: 2
page: 2
section: "2.1"
topic: "The 200k token reality and why bigger windows don't equal better understanding"
---

## Context windows in practice

The previous section introduced how agents navigate codebases through tools like Glob, Grep, and Read.
Each file read, each search result returned, each directory listed—all consume tokens from a finite budget called the **context window**.
Understanding how context windows work in practice, including their non-obvious limitations, is essential for effective ASD.

### The 200k token reality

Claude Code operates with approximately 200,000 tokens of context.
Enterprise plans extend this to 500,000 tokens, and a 1 million token beta is available for certain Claude models.
Codex provides roughly 192,000 tokens.
These are substantial capacities—200,000 tokens represents approximately 150,000 words or 400-500 pages of prose.

The scale invites a reasonable assumption: larger context windows should enable better understanding of complex codebases.
Load more files, provide more history, give the agent everything it might need.

This assumption is incorrect.

Context windows do not function like computer memory where more capacity simply allows more storage.
They function more like human working memory: effective up to a point, then subject to interference, confusion, and degradation.

### The lost in the middle effect

Research from Stanford and Meta, published in 2024, demonstrated a consistent pattern in how language models process long contexts.
The study, titled "Lost in the Middle: How Language Models Use Long Contexts," revealed a distinctive U-shaped performance curve.

Models perform best when relevant information appears at the very beginning (primacy bias) or very end (recency bias) of the context.
Performance degrades significantly—by 15 to 20 percentage points—when critical information is positioned in the middle.

The findings were stark.
In multi-document retrieval tests, GPT-3.5-Turbo's accuracy with information placed mid-context dropped below its closed-book performance.
The model performed worse with the documents than without them.
Adding more context actively hurt its ability to answer questions.

This phenomenon stems from transformer attention mechanisms.
Rotary Position Embedding (RoPE), commonly used in modern LLMs, introduces decay effects that cause models to prioritize tokens at the beginning and end of sequences.
The middle receives disproportionately less attention regardless of content importance.

For practical ASD work, this means the position of information within the context window matters as much as its presence.
A critical architectural decision buried in the middle of a long conversation may be effectively invisible to the agent, even though it technically remains within the window.

### Why bigger windows do not equal better performance

The assumption that context capacity improvements translate to performance improvements encounters three fundamental problems.

**Signal dilution** occurs as context length increases.
Adding more files, more conversation history, more documentation does not merely provide more information—it also dilutes the relevance of existing information.
The critical function signature becomes one needle among thousands of lines of semi-relevant code.

Research on context length and accuracy demonstrates this effect directly: model performance often peaks well below maximum context capacity.
All else equal, longer prompts produce less accurate results than shorter prompts.
The relationship between context size and quality is not linear.

**Attention costs scale quadratically** with context length.
Self-attention computation grows with the square of token count, making longer contexts exponentially more expensive to process.
This computational reality creates practical ceilings on context utilization long before theoretical limits are reached.

**Working memory bottlenecks** emerge independently of context capacity.
Long before information exceeds context window size, the transformer's ability to effectively represent and communicate information within the window is exceeded.
The model can hold the tokens but cannot effectively reason across them.

The practical recommendation from practitioners: stay within 80% of the practical limit (not the theoretical one) for complex work.
For a 200,000 token window, this means treating roughly 160,000 tokens as the ceiling—and recognizing that optimal performance often occurs well below that.

### When context windows fill

Claude Code manages context consumption automatically through auto-compaction.
When context utilization reaches approximately 75-95% of capacity (the exact threshold varies), the system triggers compaction.

During compaction, Claude Code analyzes the conversation, identifies key information worth preserving, creates a summary of previous interactions and decisions, and replaces old messages with that summary.
The agent then continues with preserved but condensed context.

The `/compact` command triggers this process manually.
Strategic manual compaction at logical breakpoints—after completing a feature, before starting a new task—prevents the system from compacting mid-task when you have less control over what gets preserved.

```bash
# Manual compaction with preservation instructions
/compact preserve the authentication patterns we established
/compact summarize only the API endpoints we discussed
```

The `/status` command shows current context consumption:

```bash
/status
# Shows: model, context usage percentage, session info
```

Compaction is distinct from clearing.
The `/clear` command wipes history completely, appropriate when switching to entirely unrelated tasks:

```bash
/clear
# Removes all conversation history; starts fresh session
```

Compaction retains distilled knowledge while freeing token capacity.
Clearing removes everything.

> **Caution:** Auto-compaction can lose specific details even while preserving general patterns.
> Corrections made earlier in a session may not survive compaction, causing the agent to repeat mistakes.
> Custom instructions from Claude Skills have been reported to vanish after compaction triggers.

### Practical context management

Several strategies help manage context effectively in long coding sessions.

**Front-load critical information.**
CLAUDE.md and AGENTS.md files load at the beginning of every session, occupying a privileged position in the context window.
Instructions there receive disproportionate attention.
The middle of a long conversation is the worst place for important guidance.

**Chunk rather than dump.**
Loading an entire 10,000-line file when only one function is relevant wastes context capacity and introduces noise.
Read specific sections, use line offsets, target the minimal relevant code.

**Reset at natural boundaries.**
Context accumulated during one task often becomes noise for the next.
The conversation history of debugging an authentication issue provides little value when implementing a new payment feature—and may actively confuse the agent.

**Use sub-agents for exploration.**
Claude Code's Explore agent conducts investigations in isolated context, returning only distilled findings.
This architecture prevents search results and exploration artifacts from polluting the main conversation.

**Track context consumption.**
The `/status` command in Claude Code shows current context usage.
Monitoring this number helps anticipate compaction and plan session boundaries.

### The paradox of long contexts

Enterprise codebases routinely exceed one million tokens.
A monorepo with thousands of files cannot fit in any current context window, regardless of advertised capacity.
The solution is not waiting for larger windows.

The solution is treating context as a scarce resource requiring deliberate engineering: selecting the minimal set of high-signal tokens that maximize the likelihood of the desired outcome.

This discipline—context engineering—represents a fundamental skill in ASD.
Larger context windows provide more headroom for complex tasks, but they do not eliminate the need for careful context curation.
A well-managed 50,000 token context often outperforms a carelessly assembled 200,000 token context.

The next sections examine what agents can infer from code versus what requires explicit documentation, and how to create project documentation that actually helps agent performance rather than consuming tokens without benefit.
