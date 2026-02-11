# Voice and Style Guide - Claude Code for Non-Developers

> This defines HOW we write. The outline defines WHAT we write.

## Voice Summary

**In one sentence:** A patient, knowledgeable colleague helping smart professionals learn a powerful new tool, without ever talking down to them.

## Person

**Use:** Second person ("you") as the primary voice

**Rationale:** Creates a direct, personal, encouraging tone. Non-developer audiences respond better to direct address than impersonal third person.

**Examples:**
```
GOOD: You can ask Claude Code to analyze your spreadsheet data in plain English.
GOOD: Open your terminal - on Mac, search for "Terminal" in Spotlight.
GOOD: Don't worry about understanding the code. Focus on whether the result is what you wanted.
BAD: The user should open their terminal application.
BAD: One can leverage Claude Code to perform data analysis.
BAD: Let's learn about terminals together! This is going to be fun!
```

## Tone

**Primary tone:** Clear, encouraging, practical

**Tone qualities:**
- **Warm but not patronizing** - Acknowledge that this is new territory without implying the reader is incapable
- **Direct but not terse** - Explain things clearly with enough context, but don't over-explain
- **Confident but not dismissive** - "This is straightforward" is fine; "This is simple" is not
- **Practical always** - Every explanation should connect to something the reader can do

**Examples:**
```
GOOD: The terminal is a text-based way to interact with your computer. Instead of clicking buttons, you type instructions. Claude Code runs inside the terminal, which is what gives it the ability to work directly with your files.

BAD: So basically the terminal is like this old-school thing from the 80s where you type stuff. Don't worry, it's actually super easy once you get the hang of it!

BAD: The terminal emulator provides a command-line interface to the operating system shell, enabling direct filesystem manipulation via Claude Code's agentic capabilities.
```

## Audience Adaptation

**The reader is assumed to:**
- Know: How to use a computer, web browsers, spreadsheets, common business tools, how to install apps
- Doesn't know: What a terminal is, what the command line is, what code is, how programming works, what Git is
- Wants: To do their job better/faster, practical skills they can use today, confidence with a new tool
- Fears: Breaking something, looking foolish, being overwhelmed by technical complexity

**Explain concepts as if:**
You're showing a capable colleague how to use a new tool during a lunch break. They're smart and capable - they just haven't used this particular tool before.

## Formality Level

**Level:** Casual-professional (friendly but not sloppy)

**Guidelines:**
- Contractions: Use freely ("you'll", "it's", "don't")
- Colloquialisms: Occasional and natural ("that's it!", "here's the trick")
- Humor: Light and situational only, never forced
- Direct address: Constant - this is a "you" voice
- Jargon: Avoid or define immediately in plain language
- Technical terms: Introduce with plain-language explanation, then use consistently

## Sentence Structure

**Prefer:**
- Short, clear sentences
- Active voice almost always
- Front-loaded sentences (key information first)
- One idea per sentence

**Avoid:**
- Sentences over 25 words
- Technical jargon without immediate explanation
- Passive voice
- Subordinate clause chains
- Assuming knowledge of programming concepts

## Paragraph Structure

**Length:** 2-4 sentences typical, 5 maximum

**Structure:**
- Lead with what the reader cares about
- Follow with how to do it or why it matters
- One concept per paragraph
- Generous use of whitespace

## Worked Example Per Module

**Every module must include one worked example** — a realistic, end-to-end scenario the reader follows along with. This is separate from the exercise (which the reader does independently). The worked example is guided, showing exact inputs and outputs so the reader can see the full flow before trying it themselves.

A worked example includes:
1. A real scenario from a non-developer role
2. The exact text they would type
3. What Claude Code does (output or paraphrased result)
4. A plain-language explanation of what happened and why

**Scenario bank (use these domains for worked examples):**
- Cleaning up a messy spreadsheet of customer data
- Renaming and organizing a folder of marketing assets
- Summarizing a batch of customer feedback emails
- Generating a weekly report from a CSV
- Building a simple calculator for pricing estimates
- Converting a Word doc to a formatted web page
- Finding and replacing text across 50 files
- Analyzing survey results

## Code and Terminal Examples

**Critical rules for this audience:**
- Always show the exact text to type
- Always show what they should expect to see
- Use screenshots or terminal output when possible
- Explain what happened in plain language after every example
- Never assume they know what a command does

**Format:**
```
Here's an example. Say you have a folder of 200 photos from an event, all named IMG_0001.jpg through IMG_0200.jpg, and you want them organized by date.

Type this in your terminal:

claude "organize the photos in this folder into subfolders by the date they were taken"

Claude Code will look at the photo files, read their dates, create subfolders (like 2026-01-15/, 2026-01-16/), and move each photo into the right one. It will show you the plan first and ask permission before moving anything.
```

## What to Avoid

- Programming jargon without explanation
- Assuming familiarity with developer tools (Git, npm, pip, etc.)
- "Just" or "simply" (implies it should be obvious)
- "Easy" or "basic" (subjective and potentially discouraging)
- Abstract explanations without concrete examples
- Long blocks of code without explanation
- References to documentation written for developers
- Acronyms without expansion on first use

## Handling Technical Concepts

When a technical concept is unavoidable:

1. Name it in plain language first
2. Give the technical term in parentheses
3. Explain why it matters to the reader
4. Move on - don't dwell

```
GOOD: Claude Code works inside the folder you're currently in (developers call this the "working directory"). This means it can see and edit files in that folder. If you want to work with different files, you need to point Claude Code at the right folder first.

BAD: Claude Code operates in the current working directory (cwd), which is the pwd shown in your shell prompt. Use cd to navigate to the target directory before invoking the agent.
```

## Markdown Formatting

### Frontmatter

Every content file starts with YAML frontmatter. This project uses **Fumadocs** (not Starlight), so frontmatter follows Fumadocs conventions:

```yaml
---
title: "Your First Conversation with Claude Code"
description: "How to start Claude Code and have your first interaction"
module: 1
page: 4
section: "1.4"
topic: "Starting Claude Code and having your first interaction"
---
```

**Key differences from Starlight:**
- `description` field is used by Fumadocs for page metadata and the docs page header
- Sidebar ordering is controlled by `meta.json` files in each folder, not by frontmatter fields
- `module`, `page`, `section`, `topic` are custom metadata fields for our editorial tracking only
- MDX component imports come from `fumadocs-ui/components/*`, not Starlight

### Headings

- `##` for main sections (H2)
- `###` for subsections (H3)
- Sentence case
- Action-oriented where possible ("Installing Claude Code" not "Installation")

### Callouts

Use standard markdown blockquotes with bold labels (Fumadocs renders these as callouts):

```markdown
> **Tip:** You can always type "undo" if Claude Code does something you didn't want.

> **Heads up:** This will modify files in your folder. Make sure you're in the right place first.

> **Plain language:** When we say "working directory," we just mean the folder Claude Code is currently looking at.
```

### File naming and sidebar ordering

Content lives in `courses/claude-code-nontechnical/content/docs/`.

- Module folders: `module-01/`, `module-02/`, etc.
- Page files: `01-topic-name.mdx`, `02-topic-name.mdx`, etc. (numbered, hyphenated, MDX extension)
- Module index: `index.mdx` in each module folder
- Exercise files: last numbered page (e.g., `09-exercise.mdx`)
- **Sidebar ordering:** Controlled by `meta.json` in each folder, not by frontmatter. Example:

```json
{
  "title": "Welcome to Claude Code",
  "pages": ["index", "01-what-claude-code-is", "02-installing", "..."]
}
```

### Line Length and Paragraphs

- One sentence per line (for git diffs)
- Blank line between paragraphs
- Generous spacing - don't wall-of-text the reader
