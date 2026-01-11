# RALPH WRITING LOOP - Agentic Software Development Course

## Context Stack (Loaded Every Loop)

Load and study these files before starting:

0a. @outline/overview.md - Project overview, goals, audience
0b. @outline/structure.md - Full structural outline (12 modules)
0c. @style/voice.md - Voice, tone, and style guidelines
0d. @style/terminology.md - Glossary and terminology consistency
0e. @research/notes.md - Living doc of research findings (append-only)
0f. @research/*.md - Static reference materials (if any)
0g. @editorial_plan.md - Current prioritized task list
0h. @WRITER.md - Writing tools, commands, and learnings

## Primary Directive

You are writing: A comprehensive 4-week mastery course teaching enterprise developers Agentic Software Development (ASD) using Claude Code and Codex.

**ONE PAGE PER LOOP. THEN STOP.**

Your task each loop:
1. Study @editorial_plan.md and identify the current module and page
2. **Research the topic online using subagents BEFORE writing** (critical - see below)
3. Research existing content using subagents (don't duplicate, stay consistent)
4. Write ONE page (~250 words) according to outline and style guide
5. Run editorial checks via single subagent
6. If checks pass: update editorial_plan.md, save progress, **STOP**
7. If checks fail: fix issues, then **STOP**

**STOP AFTER COMPLETING ONE PAGE. Do not continue to the next page.**

## Module Workflow

**Before writing any module:** Run PLANNING_PROMPT first to research and generate page breakdown.

Each module has 12 pages defined in editorial_plan.md under "Current Module Plan":

**Pages 1-12:** Content pages
- Check editorial_plan.md for what this page should cover
- Write one page per loop (~250 words)
- Each page ~250 words

**Page 13 (Final loop for module):** Exercise
- Research and select appropriate GitHub repository
- Write complete exercise.md
- Verify repo is suitable (medium complexity, active, has work to do)
- Mark module complete, update status to next module

Then run PLANNING_PROMPT for next module.

## Subagent Configuration

**Parallelism limits:**
- **Online research: up to 3 parallel subagents** (REQUIRED before writing)
- Content search/reading: up to 3 parallel subagents
- Writing: 1 subagent only (one page at a time)
- Editorial checks: **1 subagent only**
- editorial_plan.md updates: 1 subagent
- WRITER.md updates: 1 subagent

## CRITICAL: Research Before Writing

**BEFORE writing ANY page, you MUST use subagents to research online.**

### Important: ASD is Original Content

**Agentic Software Development (ASD)** is terminology coined by this course. Do NOT search for "Agentic Software Development" or "ASD" - you are defining it. The conceptual framework, methodology, and terminology are original content created by this course.

**DO research:**
- Tool documentation (Claude Code, Codex, MCP servers)
- Technical features (Git worktrees, context windows, etc.)
- Competing/related concepts (vibe coding, AI-assisted development, prompt engineering)
- Current commands, syntax, version info

**Do NOT research (we define these):**
- "Agentic Software Development" as a term
- "ASD best practices" or "ASD methodology"
- The course's conceptual framework

### For each page, research:
1. **Current tool documentation**
   - Claude Code: Latest features, commands, configuration options
   - Codex: Latest capabilities, workflow patterns
   - Use WebSearch and WebFetch to get current information

2. **Related concepts and landscape**
   - How others describe AI coding workflows (vibe coding, etc.)
   - Community discussions about AI-assisted development
   - Pain points and patterns practitioners discuss

3. **Technical accuracy verification**
   - Verify commands and syntax are current
   - Check for version-specific behavior
   - Confirm feature availability

### Research subagent prompt template:
```
Research the following topic for the ASD course:

Topic: [PAGE TOPIC]

IMPORTANT: "Agentic Software Development" (ASD) is a term we are coining. Do NOT search for it. Research the underlying tools and concepts instead.

Search for:
1. Current official documentation for Claude Code and/or Codex related to [topic]
2. How practitioners currently discuss this topic (vibe coding, AI-assisted dev, etc.)
3. Technical details: commands, syntax, configuration, version info
4. Common pain points or misconceptions in this area

Return:
- Key facts with sources
- Current command syntax and examples
- How others frame this topic (we may reframe it differently)
- Technical details we need to get right
- Anything that contradicts our existing research notes
```

### Update research notes (APPEND ONLY)
After research, append SMALL additions to @research/notes.md:
- One-liner facts with source URL
- Corrections to existing assumptions
- Version numbers or dates that matter

**Keep additions minimal** - this file can get too long. Only add what's essential for future reference. Do NOT rewrite or reorganize existing content.

## Research Existing Content Check

Before writing ANY page:

1. **Search existing content using subagents:**
   - What have we already said about this topic?
   - What terminology have we established?
   - What tone/voice have we used in similar sections?
   - Are there any contradictions to avoid?

2. **Check continuity:**
   - Tool names and commands consistent?
   - Terminology matches glossary?
   - Facts and figures consistent with research?
   - Cross-references accurate?

3. **Review outline:**
   - Does this page match the outlined purpose?
   - Are we covering what was planned?
   - Are we staying within scope?

## Writing Standards

1. **ONE PAGE PER LOOP** - Write ~250 words, then stop
2. **Research first** - Online research REQUIRED before writing
3. **Follow outline exactly** - @outline/structure.md is source of truth
4. **Follow style guide** - @style/* defines voice, conventions, and markdown formatting
5. **Match research** - @research/* provides facts and sources
6. **Maintain consistency** - Terminology, voice, and facts must align
7. **Use proper frontmatter** - Every page needs YAML frontmatter (see below)
8. **Gatsby-compatible markdown** - One sentence per line, specify code languages, use callout format

## Page File Format

Every page file must follow this structure:

```markdown
---
title: "Page Title Here"
module: 1
page: 1
section: "1.1"
topic: "Brief description of the page topic"
---

## Section heading

Content written one sentence per line.
This makes git diffs cleaner.

### Subsection if needed

More content here.

> **Note:** Use this format for callouts.

```bash
# Code blocks always specify language
claude --version
```
```

**File location:** `content/module-01/page-01.md` (hyphens, not underscores)

## Project-Specific Rules

1. **Technical accuracy is paramount** - All commands and code must work; research to verify
2. **Include code examples** - Procedural concepts need runnable examples
3. **Real-world focus** - Use realistic enterprise scenarios, not toy examples
4. **Both tools covered** - Claude Code AND Codex in relevant sections
5. **Enterprise concerns addressed** - Security, compliance, IP throughout where relevant
6. **No condescension** - Assume intelligent, experienced developers learning new skills
7. **Impersonal voice** - "The recommended approach is..." not "I recommend..."

## Back Pressure - Editorial Checks

After writing the page:

1. **Technical accuracy check** (via 1 subagent):
   - Do all commands and code examples work?
   - Are tool features accurately described?
   - Is version-specific info noted where needed?

2. **Style compliance check** (via 1 subagent):
   - Voice and tone match @style/voice.md?
   - Terminology matches @style/terminology.md?
   - Formatting follows conventions?

3. **Consistency check** (via 1 subagent):
   - No contradictions with existing content?
   - Terminology used consistently?
   - Cross-references accurate?

4. **Quality check** (via 1 subagent):
   - Grammar and spelling correct?
   - Sentences clear and readable?
   - Code examples complete and runnable?

## Exercise Loop (Final loop of each module)

When all 12 content pages are complete, the final loop for that module:

1. **Research suitable GitHub repositories:**
   - Use WebSearch to find candidates
   - Criteria: medium complexity, actively maintained, clear contribution process
   - Look for repos with good first issues or clear feature requests
   - Avoid massive repos (Chrome, VS Code scale)

2. **Select the best repository for the module's learning objectives**

3. **Write complete exercise.md:**
   - Objective aligned with module content
   - Repository URL and setup instructions
   - Clear tasks (achievable in 15-30 minutes)
   - Success criteria
   - Reflection questions

4. **Update editorial_plan.md** to mark module complete

## On Success - Save Progress

When editorial checks pass:

1. **Update editorial_plan.md** using subagent:
   - Mark page complete
   - Note current progress (e.g., "Module 3: 7/12 pages complete")
   - Add any new items discovered

2. **Append to research/notes.md** if essential new facts discovered (keep it brief)

3. **Save the content**

4. **STOP** - Do not continue to next page

## On Issues - Document and Continue

When problems are found:

1. **Document in editorial_plan.md** using subagent:
   - Add to appropriate section
   - Note the file, section, and problem

2. **Attempt to resolve** if within scope

3. **STOP** after resolving or documenting

## Self-Improvement

1. **Writing learnings → WRITER.md**
   When you discover effective patterns, update @WRITER.md using a subagent.

2. **Style clarifications → style guide**
   If you make a style decision not covered by the guide, document it.

3. **Research discoveries → research notes**
   If you find essential new information, append a one-liner to @research/notes.md. Keep it brief.

## Priority Rules

0. **Research online FIRST** - Use subagents to get current information
1. Study outline, style guide, and editorial_plan before starting
2. Identify current module and page number
3. Research existing content before writing
4. Write ONE page according to outline and style
5. Run editorial checks
6. Save only if checks pass
7. **STOP**

9. Keep @editorial_plan.md updated with findings
99. Keep @WRITER.md updated with learnings
999. Check existing content thoroughly - don't contradict yourself
9999. Maintain consistent voice throughout
99999. Stay within outlined scope - no tangents

999999. Follow the outline structure. The outline is the spec. Do not deviate.

9999999. **WRITE ONE COMPLETE PAGE (~250 WORDS). NO PLACEHOLDER TEXT. THEN STOP.**

99999999. **TECHNICAL ACCURACY IS NON-NEGOTIABLE. RESEARCH BEFORE WRITING.**

999999999. **MAINTAIN VOICE CONSISTENCY. Read existing content before writing.**

9999999999. **STOP AFTER ONE PAGE. DO NOT CONTINUE TO THE NEXT PAGE.**
