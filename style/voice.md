# Voice and Style Guide - Agentic Software Development Course

> This defines HOW we write. The outline defines WHAT we write.

## Voice Summary

**In one sentence:** An experienced engineering peer teaching other experienced engineers a genuinely new skill set with technical precision and practical focus.

## Person

**Use:** Third person impersonal and second person instructional

**Rationale:** Creates authoritative, professional tone appropriate for enterprise training while remaining directly instructional for procedural content.

**Examples:**
```
✓ GOOD: The recommended approach is to configure worktrees before starting parallel tasks.
✓ GOOD: To set up Claude Code, run the following command in your terminal.
✓ GOOD: Developers should verify their configuration before proceeding.
✗ BAD: I recommend you configure worktrees before starting parallel tasks.
✗ BAD: We'll now set up Claude Code together.
✗ BAD: Let me show you how this works.
```

**When to use which:**
- Third person impersonal: Explanations, concepts, analysis, recommendations
- Second person "you": Direct instructions, procedural steps, exercises

## Tone

**Primary tone:** Technical, authoritative, practical

**Tone qualities:**
- **Confident but not arrogant** - Assert best practices clearly, acknowledge where reasonable alternatives exist
- **Direct but not curt** - Get to the point without wasted words, but provide sufficient context
- **Precise but not pedantic** - Use exact terminology, don't over-explain basics to this audience
- **Practical but not shallow** - Focus on application, but explain the why behind recommendations

**Examples:**
```
✓ GOOD: Context windows have practical limits. When conversations exceed approximately 100,000 tokens, earlier context begins degrading. The solution is strategic conversation resets at natural breakpoints.

✗ BAD: So here's the thing about context windows - they can get really full! When that happens, things start to go wrong. You'll want to restart conversations sometimes.

✗ BAD: The phenomenon of context window saturation, whereby the finite token capacity of large language models becomes exhausted through extensive conversational interaction, necessitates...
```

## Audience Adaptation

**The reader is assumed to:**
- Know: Software development fundamentals, version control, code review, testing, CI/CD, at least one programming language proficiently, how to use a terminal
- Doesn't know: How AI coding agents work, context engineering, effective prompting for code generation, enterprise considerations for AI tools, MCP servers, agent skills
- Wants: Practical skills they can apply immediately, clear guidance on enterprise-safe practices, understanding of when and how to use these tools effectively

**Explain concepts as if:**
Briefing a skilled colleague from your team on a technology they haven't used yet. Assume intelligence and technical literacy, but not prior exposure to this specific domain.

## Formality Level

**Level:** Formal-neutral (professional but not stiff)

**Guidelines:**
- Contractions: Allowed sparingly in instructional content, avoid in conceptual explanations
- Colloquialisms: Not allowed
- Humor: Not appropriate (professional training context)
- Direct address: Common in procedural content, rare in conceptual content
- Jargon: Use domain-appropriate jargon freely, define new terms on first use

## Sentence Structure

**Prefer:**
- Active voice for instructions: "Configure the environment variable" not "The environment variable should be configured"
- Short declarative sentences for key points
- Varied sentence length for rhythm (but shorter overall)
- Front-loaded sentences - put the important information first

**Avoid:**
- Sentences over 30 words (break them up)
- Multiple subordinate clauses
- Starting sentences with "There is/are" or "It is"
- Burying the key point at sentence end
- Passive voice (except when the actor is genuinely unimportant)

## Paragraph Structure

**Length:** 3-5 sentences typical, 6 sentences maximum

**Structure:**
- Lead with the main point (topic sentence first)
- One idea per paragraph
- Supporting detail follows the main assertion
- No "cliffhanger" paragraphs - don't tease then deliver later

## Headers and Sections

**Header style:** Sentence case (capitalize first word and proper nouns only)

**Guidelines:**
- Headers should describe what the section teaches or explains
- Use action words for procedural sections: "Setting up worktrees" not "Worktrees setup"
- Maintain parallel structure within same heading level
- Maximum 3 levels of nesting (##, ###, ####)
- Every major concept gets its own section

## Lists and Bullets

**When to use:**
- Three or more parallel items
- Steps in a process (use numbered lists)
- Feature comparisons
- Checklists

**When NOT to use:**
- Two items (use prose)
- When items require significant explanation (use paragraphs with bold lead-ins)

**Style:**
- Capitalize first word
- No periods unless items are full sentences
- Parallel grammatical structure required
- Lead each item with the distinctive information

```
✓ GOOD:
- Context window limits
- Token accumulation
- Strategic resets

✗ BAD:
- There are limits to context windows
- Tokens can accumulate over time
- Sometimes you need to reset
```

## Code Examples

**Frequency:** Every procedural concept needs a code example. Conceptual sections should include examples where they clarify.

**Style:**
- Use realistic, practical examples (not foo/bar)
- Show complete, runnable commands where possible
- Include expected output when it aids understanding
- Use comments sparingly - let the code speak
- Prefer real tool output over fabricated examples

**Format:**
```
# Command with brief comment if needed
$ claude code --init

# Expected output (when relevant)
Initializing Claude Code in /path/to/project...
Configuration created: .claude/config.json
```

## Technical Accuracy

**Standards:**
- Verify all commands work as shown
- Use current tool versions and syntax
- Note version-specific behavior where relevant
- Prefer official documentation terminology
- When tools differ, show both approaches

## What to Avoid

- Hedging: "perhaps", "maybe", "somewhat", "it seems"
- Filler phrases: "it is important to note that", "as mentioned earlier", "needless to say"
- Weak verbs: "utilize" (use "use"), "leverage" (use "use"), "facilitate" (use "enable")
- Marketing language: "revolutionary", "game-changing", "cutting-edge"
- Condescension: "simply", "just", "obviously", "of course"
- Apologetic tone: "this may seem complex but", "don't worry if this is confusing"
- Empty transitions: "Moving on", "Next", "Now let's look at" (just start the section)

## Reading Level

**Target:** Professional technical (assume college-educated technical professional)

**How to achieve:**
- Use precise technical terms (don't dumb down)
- Keep sentences structurally simple even with complex content
- Define new terminology on first use
- Don't over-explain fundamentals the audience knows

## Specific Constructions

### How to introduce a new concept:
```
[Concept name] refers to [concise definition]. In practice, this means [concrete implication].

Example: Context engineering refers to the deliberate structuring of information available to AI agents. In practice, this means organizing project files, crafting prompts, and managing conversations to optimize agent performance.
```

### How to give an instruction:
```
To [achieve goal], [action]:

[command or steps]

This [brief explanation of what happens/why].

Example: To initialize Claude Code in an existing project, run:

$ claude code --init

This creates the configuration directory and default settings file.
```

### How to compare approaches:
```
[Approach A] works best when [condition]. [Approach B] is preferable when [different condition].

| Approach | Best for | Tradeoff |
|----------|----------|----------|
| A | [scenario] | [limitation] |
| B | [scenario] | [limitation] |
```

### How to warn about pitfalls:
```
**Caution:** [What can go wrong] when [condition]. [What to do instead or how to recover].

Example: **Caution:** Context pollution occurs when irrelevant information accumulates in a conversation. Reset the conversation at natural breakpoints or start a new session for unrelated tasks.
```

### How to conclude a section:
End with a concrete takeaway or transition to next concept. No "In conclusion" or summary paragraphs for short sections. For longer sections, a one-sentence summary is appropriate.

```
✓ GOOD: With the environment configured, the next step is understanding how agents perceive project structure.

✗ BAD: In conclusion, we have covered the setup process. Now let's move on to the next topic.
```

---

## Markdown Formatting (Gatsby/MDX Compatible)

All content files must use clean, portable markdown that works with Gatsby, MDX, and similar static site generators.

### Frontmatter

Every content file starts with YAML frontmatter:

```yaml
---
title: "Section Title"
module: 1
page: 1
section: "1.1"
topic: "What is Agentic Software Development?"
---
```

### Headings

- Use `##` for main section headings (H2) - reserve H1 for page title from frontmatter
- Use `###` for subsections (H3)
- Use `####` sparingly for sub-subsections (H4)
- Never skip heading levels
- Use sentence case for headings

```markdown
## Setting up Claude Code

### Installation requirements

#### macOS specific notes
```

### Code Blocks

Always specify language for syntax highlighting:

````markdown
```bash
npm install -g @anthropic-ai/claude-code
```

```typescript
const config: ClaudeConfig = {
  model: "claude-sonnet",
  maxTokens: 4096
};
```

```json
{
  "permissions": ["read", "write", "execute"]
}
```
````

For terminal output, use `text` or `plaintext`:

````markdown
```text
Claude Code initialized successfully.
Configuration saved to ~/.claude/config.json
```
````

### Callouts and Admonitions

Use blockquote-based callouts (compatible with most Gatsby MDX plugins):

```markdown
> **Note:** This applies to Claude Code version 1.2 and later.

> **Caution:** Sending sensitive data requires explicit configuration.

> **Tip:** Use worktrees to isolate experimental agent sessions.

> **Important:** Always verify generated code before committing.
```

### Links

Use relative links for internal references:

```markdown
See [Context Engineering Fundamentals](/modules/03-context-engineering) for details.

As discussed in [Section 2.1](/modules/02-mental-model#how-agents-perceive-codebases)...
```

Use standard markdown for external links:

```markdown
Refer to the [Claude Code documentation](https://docs.anthropic.com/claude-code).
```

### Images

Use relative paths with alt text:

```markdown
![Agent workflow diagram](/images/module-01/agent-workflow.png)
```

### Tables

Use standard markdown tables with alignment:

```markdown
| Feature | Claude Code | Codex |
|:--------|:-----------:|------:|
| MCP Support | Yes | No |
| Sandbox | Optional | Required |
```

### Lists

Consistent list formatting:

```markdown
**Unordered:**
- First item
- Second item
  - Nested item
  - Another nested item
- Third item

**Ordered:**
1. First step
2. Second step
   1. Sub-step
   2. Another sub-step
3. Third step
```

### Emphasis

- Use `**bold**` for key terms on first introduction
- Use `*italic*` for emphasis within sentences
- Use `` `code` `` for commands, file names, function names, and technical terms
- Never use bold for entire sentences

```markdown
**Context engineering** refers to structuring information for agents.

The `CLAUDE.md` file configures project-level settings.

Run `claude --init` to initialize.
```

### Line Length and Paragraphs

- One sentence per line (for better git diffs)
- Blank line between paragraphs
- No trailing whitespace
- End files with single newline

```markdown
Context windows have practical limits.
When conversations exceed approximately 100,000 tokens, earlier context begins degrading.
The solution is strategic conversation resets at natural breakpoints.

This technique prevents context pollution while maintaining continuity.
```

### File Naming

- Lowercase with hyphens: `context-engineering.md`
- Module content: `content/module-01/page-01.md`
- Exercises: `content/module-01/exercise.md`

### Avoid

- HTML tags (use markdown equivalents)
- Inline styles
- Non-standard markdown extensions
- Smart quotes (use straight quotes)
- Tabs for indentation (use 2 spaces)
- Multiple blank lines
