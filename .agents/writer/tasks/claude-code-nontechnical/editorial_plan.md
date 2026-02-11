# Editorial Plan - Claude Code for Non-Developers

> Generated: February 2026
> Overall Progress: 36/~80 pages (~45% content complete)
> Word Count: ~39,300 / ~64,000 target
> Content destination: `courses/claude-code-nontechnical/content/docs/`
> Site framework: Fumadocs (Next.js) — separate from the root Astro/Starlight site

## Current Task

**Module 4 complete. Module 5 planning is next.**

## Module Progress

| Module | Status | Pages | Exercise |
|--------|--------|-------|----------|
| 1. Welcome to Claude Code | Complete | 8/8 | Complete |
| 2. Thinking in Conversations | Complete | 8/8 | Complete |
| 3. Working with Data | Complete | 9/9 | Complete |
| 4. Automating Repetitive Tasks | Complete | 9/9 | Complete |
| 5. Building Simple Tools | Pending | 0/8 | Not started |
| 6. Claude Code for Your Role | Pending | 0/10 | Not started |
| 7. Working Safely and Effectively | Pending | 0/8 | Not started |
| 8. Your Claude Code Workflow | Pending | 0/8 | Not started |
| 9. Claude Code for Music | Pending | 0/8 | Not started |

## Current Module Plan

**Module 4: Automating Repetitive Tasks**
> Generated: 2026-02-07
> Based on outline/structure.md sections 4.1-4.4 and research

### Page Breakdown

- [x] Page 1: Spotting automation opportunities *(written and edited 2026-02-08)* — The "I do this every week" test for identifying tasks worth automating. Four criteria: repeatable pattern, clear inputs and outputs, happens frequently, low judgment required. The xkcd "Is It Worth the Time?" framework adapted for plain language. How Claude Code changes the equation: setup cost drops from hours of scripting to minutes of describing. When NOT to automate: one-time tasks, high-judgment tasks, high-stakes tasks you can't verify. Teresa Torres's practical test: choose Claude Code when work involves repetitive processes with consistent frameworks.
- [x] Page 2: Your first automation *(written and edited 2026-02-08)* — Bridge from Module 3's one-off tasks to repeatable automation. The core pattern: (1) do a task once interactively with Claude Code, (2) notice you'll need to do it again, (3) ask Claude Code to save it as something reusable. Concrete example: you cleaned up a CSV last month, now you have a new one with the same format. Instead of re-explaining everything, you describe the pattern once. The three levels of automation: one-off commands, saved instructions (slash commands), scheduled execution. Start with the simplest level.
- [x] Page 3: Bulk file operations *(written and edited 2026-02-08)* — Renaming hundreds of files at once (photos by date, invoices by vendor, documents by type). Organizing files into subfolders automatically. Real case study: the 1,400 screenshots organized by project and content type. Converting file formats in batch (image resize, document conversion). The "test on a few, then run on all" approach. Safety: always work on a copy of the folder, review results before deleting originals. Permission handling during bulk operations — how to approve efficiently without bypassing safety.
- [x] Page 4: Text and document processing *(written and edited 2026-02-08)* — Find-and-replace across many files ("change Q3 2025 to Q4 2025 in all reports"). Handling replacements that require judgment (marketing vs. legal files). Extracting information from documents (pulling key data from invoices — vendor name, invoice number, date, total). Text-based vs. scanned PDF distinction. Verification habit carried from Module 3. **Worked example:** Processing 50 customer feedback text files — categorize as bug report, feature request, praise, or complaint, generate summary report with counts and representative quotes. Converting document formats with pandoc. Combining multiple files into one. Safety: text replacements change content inside files, rewind and Plan mode for high-stakes operations.
- [x] Page 5: Mail merge and templates *(written and edited 2026-02-08)* — Using Claude Code for template-based tasks: "For each row in this spreadsheet, fill in this template and save a separate file." Practical examples: personalized email drafts from a contact list, individual reports from a data set, form letters with variable content. How to describe a template to Claude Code — showing the pattern with one example and letting it apply to all. The Dan Shipper expense report workflow: drop transaction files in a folder, one command generates a categorized web page.
- [x] Page 6: Saving your work as slash commands *(written and edited 2026-02-08)* — What slash commands are: saved instructions that Claude Code follows when you type a short name. How to create one: make a text file with instructions, put it in the right folder. Step-by-step walkthrough of creating a `/weekly-report` command. The `$ARGUMENTS` placeholder for flexible commands. Where to save them: personal commands (just for you) vs. project commands (shared with your team). Real examples from non-developers: `/headlines`, `/seo`, `/competitive-research`, `/today`. The skill-creator tool that helps you build commands through conversation.
- [x] Page 7: When automation goes wrong *(written and edited 2026-02-08)* — Four traps that catch non-developers: (1) silent overwrites — mv/cp replace existing files without warning, rm bypasses trash, rewind doesn't track terminal commands; (2) permission fatigue — approving on autopilot during bulk operations, mitigated by session-level permissions and Plan mode; (3) scope creep — Claude processing subfolders and file types you didn't intend, prevented by explicit boundaries and dry runs; (4) the automation trap — spending more time automating than the task would take manually (xkcd #1319). Recovery section covering rewind, backups, and fresh sessions.
- [x] Page 8: Your automation toolkit *(written and edited 2026-02-08)* — Summary of automation skills from this module. Quick reference table: common automation prompts for non-developers (10 starter prompts covering files, text, templates, reports). The automation decision guide: automate, do manually, or ask a developer. Safe batch operations checklist (back up, test small, review plan, set boundaries, spot-check, keep backup). Setting up an automation project folder with CLAUDE.md example. Slash command starter kit: weekly report, file organization, text processing. Preview of Module 5: graduating from automation to building simple tools.
- [x] Page 9 (Exercise): Automate a weekly feedback report *(written and edited 2026-02-08)* — Guided exercise (15-20 min). Learner creates a folder with 20 customer feedback text files (mix of bug reports, feature requests, praise, and complaints). Tasks: (1) ask Claude Code to read all files and categorize each one, (2) generate a summary report showing counts by category with example quotes, (3) save the approach as a slash command (`/feedback-summary`) so it can be rerun next week, (4) test the slash command with a new batch of five files. Optional stretch: add a bar chart of categories, create a CLAUDE.md with category definitions, export the results as an HTML page.

### Research Summary

Key findings that inform this module:

- **Claude Code dramatically lowers the automation threshold.** Setup costs drop from hours of scripting to minutes of describing in plain English. The xkcd "Is It Worth the Time?" break-even shifts heavily toward automating more things.
- **Bulk file operations are well-documented non-developer use cases.** Real cases: 1,400 screenshots organized by project type in ~20 minutes; 2,200 Downloads files sorted into 11 main categories with logical subfolders. File renaming accuracy is about 70% — spot-checking is essential.
- **Silent file overwrites are the #1 safety risk.** `mv` and `cp` replace existing files at the destination without warning. `rm` bypasses system trash — deletions are permanent. Always work on copies, never originals.
- **Permission fatigue is real.** Claude Code asks permission for every file write and command by default. For bulk operations (100+ files), this means 100+ prompts unless permissions are configured. Session-level "always allow" for specific actions reduces friction safely.
- **Slash commands turn repeated workflows into one-word triggers.** A Markdown file in `.claude/commands/` or `.claude/skills/` becomes a `/command-name`. Supports `$ARGUMENTS` for flexible inputs. Real non-developer examples: `/headlines`, `/seo`, `/competitive-research`, `/today`, `/expense-report`.
- **The Dan Shipper expense report is the canonical non-developer automation example.** Drop credit card transaction files in a folder → one command → categorized web page in 10-20 minutes. System improves over time because everything runs locally with persistent context.
- **Image processing has a 2,000px batch limit.** Multi-image requests crash above this threshold. Workaround: resize with macOS `sips` before batch processing. macOS screenshot filenames contain invisible Unicode characters that break commands — use wildcards.
- **Document format conversion requires external tools.** Claude Code can install pandoc, openpyxl, python-docx, Pillow, etc. on request. It writes conversion scripts behind the scenes. The user approves the install once.
- **The automation trap is real (xkcd #1319).** What starts as "automating a task" can become an open-ended project. The module must teach when to stop: if the automation setup exceeds 15-20 minutes for a task you do weekly, step back and reassess.
- **Recovery options exist but are limited.** Esc+Esc rewind restores conversation and files to any checkpoint. But bash commands affecting external systems cannot be undone. Checkpoints persist across sessions.

### Facts to Get Right

- Slash commands: `.claude/commands/*.md` or `.claude/skills/*/SKILL.md` files — filename becomes `/command-name`
- `$ARGUMENTS` variable in slash command files gets replaced with text typed after the command name
- Personal commands: `~/.claude/commands/` (available in all projects); project commands: `.claude/commands/` (shared via repo)
- `mv` and `cp` overwrite files at destination without warning — critical safety fact
- `rm` bypasses system trash — deletions are permanent, not recoverable from trash
- File renaming accuracy in bulk operations: ~70% (based on 2,200-file test)
- Image batch processing: 2,000px max per dimension for multi-image requests; use `sips --resampleHeightWidthMax 1500` to resize first
- macOS screenshot filenames contain invisible Unicode U+202F characters that break CLI operations
- Claude Code asks permission for every file write and bash command by default — session-level "always allow" reduces prompts
- Plan mode (Shift+Tab twice) lets Claude analyze without touching files until you approve
- Document conversion tools: pandoc (20+ formats), openpyxl (Excel), python-docx (Word), Pillow (images), pdfplumber (PDF extraction)
- Headless mode: `claude -p "query"` runs Claude Code non-interactively for scripted automation
- Checkpoints persist across sessions — you can rewind even after closing and reopening Claude Code

## Previous Module Plans

### Module 3: Working with Data (Complete)
> Generated: 2026-02-07 | Completed: 2026-02-07

- [x] Page 1: Exploring data files *(written and edited)*
- [x] Page 2: Asking questions about your data *(written and edited)*
- [x] Page 3: Cleaning messy data *(written and edited)*
- [x] Page 4: Transforming and combining data *(written and edited)*
- [x] Page 5: Creating charts and visualizations *(written and edited)*
- [x] Page 6: Building summary reports *(written and edited)*
- [x] Page 7: When data analysis goes wrong *(written and edited)*
- [x] Page 8: Your data analysis toolkit *(written and edited)*
- [x] Page 9 (Exercise): Clean, analyze, and chart sales data *(written and edited)*

### Module 2: Thinking in Conversations (Complete)
> Generated: 2026-02-07 | Completed: 2026-02-07

- [x] Page 1: What Claude Code can see and do *(written and edited)*
- [x] Page 2: Giving good instructions *(written and edited)*
- [x] Page 3: Reviewing what Claude Code did *(written and edited)*
- [x] Page 4: Asking for changes and iterating *(written and edited)*
- [x] Page 5: When conversations go wrong *(written and edited)*
- [x] Page 6: Managing conversations *(written and edited)*
- [x] Page 7: Keeping context with CLAUDE.md *(written and edited)*
- [x] Page 8: Putting it all together *(written and edited)*
- [x] Page 9 (Exercise): Rewrite jargon-heavy text through iteration *(written and edited)*

### Module 1: Welcome to Claude Code (Complete)
> Generated: 2026-02-07 | Completed: 2026-02-07

- [x] Page 1: What Claude Code is and why it matters for you *(written and edited)*
- [x] Page 2: How Claude Code is different from chat AI *(written and edited)*
- [x] Page 3: The terminal is not scary *(written and edited)*
- [x] Page 4: Opening and navigating the terminal *(written and edited)*
- [x] Page 5: Installing Claude Code *(written and edited)*
- [x] Page 6: Your first conversation with Claude Code *(written and edited)*
- [x] Page 7: The feedback loop *(written, edited 2026-02-07)*
- [x] Page 8: What you can (and can't) do with Claude Code *(written and edited 2026-02-07)*
- [x] Page 9 (Exercise): Organize a messy folder *(written and edited 2026-02-07)*

## Research Gaps

- [x] Claude Code installation walkthrough (current version)
- [x] Non-developer success stories and use cases
- [x] Terminal onboarding best practices for non-technical users
- [x] Data analysis capabilities (CSV, Excel, JSON handling)
- [x] Common failure modes for non-developer users
- [x] Safety and permission system explanation
- [ ] Role-specific use case research (PM, design, analytics, ops, marketing)
- [x] Competitive positioning vs. ChatGPT/Claude.ai for file tasks
- [x] Conversation management and context window (Module 2)
- [x] CLAUDE.md for non-developers (Module 2)
- [x] Effective prompting and iteration patterns (Module 2)
- [x] Bulk file operations and automation patterns (Module 4)
- [x] Slash commands and reusable workflows (Module 4)
- [x] Text/document processing capabilities (Module 4)
- [x] Safety considerations for batch operations (Module 4)

## Notes

### Key Decisions
- 8 modules, ~8-10 pages each
- Shorter pages (~800 words) than ASD course - less density for non-technical audience
- Plain language first, technical terms only when unavoidable
- Every example uses non-developer scenarios (data, files, reports - not code)
- Exercises are shorter (10-20 min) and more guided than ASD course
- **Every module must have one worked example** — a guided end-to-end scenario (separate from the exercise)
- Example scenarios drawn from: data cleanup, file organization, report generation, text processing, prototyping
- Module 1 worked example: organizing photos by date into subfolders (Page 7)
- Module 1 exercise: organizing a messy folder of mixed files (Page 9)
- Module 2 worked example: cleaning up a customer contacts spreadsheet through iteration (Page 5)
- Module 2 exercise: rewriting jargon-heavy text through three rounds of iteration (Page 9)
- Module 3 worked example: generating a quarterly sales chart from a CSV (Page 5)
- Module 3 exercise: clean, analyze, and chart messy sales data (Page 9)
- Module 4 worked example: processing 50 customer feedback files into a categorized summary report (Page 4)
- Module 4 exercise: automate a weekly feedback report with slash commands (Page 9)
