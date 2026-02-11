# Agent Instructions - Writing Projects

> Writing tools, structure, and learnings for this project.
> **Keep brief. NO status updates.**

## Project Structure

**There are TWO separate courses with different site frameworks:**

### ASD Course (Astro/Starlight)

```
# LIVE SITE CONTENT (write new content here)
src/content/docs/
├── index.mdx                          # Site homepage
├── module-01/                         # Module folders
│   ├── index.mdx                      # Module overview
│   ├── 01-what-is-asd.mdx            # Numbered pages (MDX format)
│   ├── 02-defining-asd.mdx
│   └── 13-exercise.mdx
└── module-02/
    └── ...

# PLANNING & REFERENCE (do not write content here)
.agents/writer/tasks/asd-course/
```

### Claude Code for Non-Developers (Fumadocs/Next.js)

```
# LIVE SITE CONTENT (write new content here)
courses/claude-code-nontechnical/content/docs/
├── index.mdx                          # Course intro page
├── meta.json                          # Root sidebar ordering
├── module-01/
│   ├── index.mdx                      # Module overview
│   ├── 01-topic-name.mdx             # Numbered pages (MDX format)
│   └── meta.json                      # Module sidebar ordering
└── module-02/
    └── ...

# PLANNING & REFERENCE (do not write content here)
.agents/writer/tasks/claude-code-nontechnical/
```

**Key difference:** Fumadocs uses `meta.json` files for sidebar ordering (not frontmatter `sidebar.order`). Each folder needs a `meta.json` with a `pages` array listing items in display order.

### Shared planning structure

```
.agents/writer/
├── AGENTS.md                          # This file
├── queue.jsonl                        # Task queue
└── tasks/
    ├── asd-course/                    # ASD course planning
    └── claude-code-nontechnical/      # Non-dev course planning
        ├── outline/
        │   ├── overview.md
        │   └── structure.md
        ├── style/
        │   └── voice.md
        ├── research/
        │   └── notes.md
        └── editorial_plan.md
```

## Quick Reference

| Action | Method |
|--------|--------|
| Word count | `wc -w src/content/docs/**/*.mdx` |
| Find placeholders | `rg "TODO\|TBD\|PLACEHOLDER" src/content/docs/` |
| Check terminology | Compare against .agents/writer/tasks/asd-course/style/terminology.md |
| Verify facts | Cross-reference .agents/writer/tasks/asd-course/research/notes.md |

## Content Conventions

**File naming (in src/content/docs/):**
- Module folders: `module-01/`, `module-02/`, etc.
- Page files: `01-topic-name.mdx`, `02-topic-name.mdx`, etc. (numbered, hyphenated, MDX extension)
- Module index: `index.mdx` in each module folder
- Exercise files: `13-exercise.mdx` (numbered as last page)

**Every file starts with YAML frontmatter:**
```yaml
---
title: "What is Agentic Software Development?"
module: 1
page: 1
section: "1.1"
topic: "The spectrum from autocomplete to autonomous agents"
---
```

**Page structure (MDX format):**
```mdx
---
title: "Page Title"
module: 1
page: 1
section: "1.1"
topic: "Brief topic description"
---

## Main heading

Content here.
One sentence per line for better git diffs.

### Subheading if needed

More content.
```

**Exercise frontmatter:**
```yaml
---
title: "Exercise: Setting Up Your First Agent Session"
module: 1
type: "exercise"
duration: "15-30 minutes"
repository: "https://github.com/org/repo"
---
```

**Marking incomplete sections:**
```markdown
<!-- STATUS: INCOMPLETE - needs examples -->
<!-- TODO: Add code samples from research -->
```

## Voice Quick Reference

- **Person:** Third person impersonal for concepts; second person for instructions
- **Tone:** Technical, authoritative, practical
- **Audience:** Enterprise developers with traditional dev experience
- **Reading level:** Professional technical

**Good:** "The recommended approach is to configure worktrees before starting parallel tasks."
**Bad:** "I recommend you configure worktrees before starting parallel tasks."

## Key Terminology

| Term | Definition | Notes |
|------|------------|-------|
| ASD | Agentic Software Development | Always capitalize; introduce full term in Module 1 |
| Agent | AI system performing multi-step tasks | Prefer over "AI", "assistant", "model" |
| Context engineering | Structuring information for AI agents | Not "prompting" |
| Context window | Max tokens agent can process | Technical term |
| Worktree | Git feature for multiple working dirs | Lowercase, one word |
| MCP | Model Context Protocol | Define on first use |

**Avoid:** "vibe coding", "hallucination" (use "confabulation"), "magic", "simple/easy"

## Markdown Quick Reference

- **Frontmatter:** Required YAML block at top of every file
- **Headings:** H2 (`##`) for sections, H3 (`###`) for subsections
- **Code blocks:** Always specify language (```bash, ```typescript, etc.)
- **Callouts:** `> **Note:**`, `> **Caution:**`, `> **Tip:**`, `> **Important:**`
- **Sentences:** One per line (better git diffs)
- **Links:** Relative for internal (`/modules/03-context`), full for external
- **Bold:** Key terms on first use only
- **Code style:** Use backticks for `commands`, `filenames`, `functions`

See style/voice.md for complete markdown formatting guide.

## Loop Workflow

**Each module = 1 planning loop + 12 writing loops + 1 exercise loop (14 total)**

| Loop | Stage | Task |
|------|-------|------|
| 0 | plan | Research module, generate 12-page breakdown |
| 1-12 | write | Write one page (~1000 words) |
| 13 | write | Find repo + write exercise.md |

**After each loop:** Update editorial_plan.md, signal completion with appropriate `--next` flag.

**Completion signals:**
- More pages in module: `metagent --agent writer finish write --next write`
- Module complete, more modules: `metagent --agent writer finish write --next plan`
- All modules complete: `metagent --agent writer finish write`

**Source of truth:**
- outline/structure.md → Module topics (what to cover)
- editorial_plan.md → Current page breakdown (generated during plan stage)

## Module Targets

| Module | Pages | Words | Topic |
|--------|-------|-------|-------|
| 1 | 12 | ~12,000 | Intro to ASD + Setup |
| 2 | 12 | ~12,000 | Agent Mental Model |
| 3 | 12 | ~12,000 | Context Engineering Fundamentals |
| 4 | 12 | ~12,000 | Context Engineering Deep Dive |
| 5 | 12 | ~12,000 | Output Validation and Iteration |
| 6 | 12 | ~12,000 | Git Workflows for ASD |
| 7 | 12 | ~12,000 | Security, IP, Compliance |
| 8 | 12 | ~12,000 | Code Review and QA |
| 9 | 12 | ~12,000 | Working with Existing Codebases |
| 10 | 12 | ~12,000 | MCP Servers |
| 11 | 12 | ~12,000 | Agent Skills and Automation |
| 12 | 12 | ~12,000 | Judgment and Personal Workflow |

**Total:** 144 pages, ~144,000 words + 12 exercises

## Exercise Format

Each exercise should:
- Use a real open source GitHub repository
- Be completable in 15-30 minutes
- Have clear objectives and success criteria
- Include setup instructions
- Provide validation steps

## Quality Checklist

Before marking a module complete:

- [ ] Matches outline scope and purpose
- [ ] Voice consistent with style guide
- [ ] Terminology matches glossary
- [ ] Facts verified against research
- [ ] No placeholder text remaining
- [ ] Transitions flow smoothly
- [ ] Appropriate length (~12,000 words per module)
- [ ] Code examples included for procedural content
- [ ] Exercise complete and tested
- [ ] Cross-references accurate

## Learnings

> Add discoveries here as you write

- {LEARNING - add as you discover effective patterns}

## Common Issues

| Issue | Solution |
|-------|----------|
| Section too long | Break into subsections, add headers |
| Tone inconsistent | Re-read previous modules before writing |
| Missing transitions | Add bridge sentences between topics |
| Passive voice creep | Search for "was/were/been" and revise |
| Code example missing | Every procedural concept needs an example |
