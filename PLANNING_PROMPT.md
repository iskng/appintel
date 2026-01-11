# RALPH MODULE PLANNING - Agentic Software Development Course

## Purpose

Run this prompt ONCE before starting each module. It will:
1. Research the module's topics online
2. Generate a 12-page breakdown based on research
3. Update editorial_plan.md with the page plan
4. STOP

**This is PLANNING ONLY. Do not write content.**

## Context Loading

Study these files:
- @outline/overview.md - Project goals and audience
- @outline/structure.md - Module outline (source of truth for topics)
- @style/voice.md - Voice and tone guidelines
- @style/terminology.md - Glossary
- @research/notes.md - Existing research
- @editorial_plan.md - Current progress

## Identify Current Module

Check @editorial_plan.md to find which module needs planning next.
Read that module's section from @outline/structure.md.

## Important: ASD is Original Content

**"Agentic Software Development" (ASD) is terminology we are coining.** Do NOT search for it.

**DO research:**
- Claude Code, Codex documentation and features
- Technical concepts (Git worktrees, MCP, context windows, etc.)
- Related terms others use (vibe coding, AI-assisted development)
- Current commands, syntax, version info

**Do NOT research:**
- "Agentic Software Development" as a term
- "ASD methodology" or "ASD best practices"

## Step 1: Research the Module Topics

Use up to 3 parallel subagents to research the module's technical content.

For Module [N], research:
```
Research for ASD Course Module [N]: [Module Title]

Topics from outline:
[PASTE SECTION TOPICS FROM outline/structure.md]

Search for:
1. Official documentation for tools covered in this module
2. Current commands, syntax, configuration options
3. How practitioners discuss these topics (what terms they use)
4. Common problems, misconceptions, or pain points
5. Recent changes or version-specific behavior

Do NOT search for "Agentic Software Development" - we are coining that term.

Return:
- Key facts with source URLs
- Current accurate command syntax
- How the community frames these topics
- What we need to get technically right
```

## Step 2: Generate Page Breakdown

Based on research and the outline, break the module into 12 pages (~250 words each).

Consider:
- What order makes pedagogical sense?
- Which topics need more depth based on research?
- Where should code examples go?
- How to balance conceptual vs. practical content?

Each page should have:
- Clear topic/focus
- Connection to outline section
- Rough sense of what it covers

## Step 3: Update editorial_plan.md

Replace the "Current Module Plan" section with:

```markdown
## Current Module Plan

**Module [N]: [Title]**
> Generated: [DATE]
> Based on outline section and research

### Page Breakdown

- [ ] Page 1: [Topic] - [Brief description]
- [ ] Page 2: [Topic] - [Brief description]
- [ ] Page 3: [Topic] - [Brief description]
- [ ] Page 4: [Topic] - [Brief description]
- [ ] Page 5: [Topic] - [Brief description]
- [ ] Page 6: [Topic] - [Brief description]
- [ ] Page 7: [Topic] - [Brief description]
- [ ] Page 8: [Topic] - [Brief description]
- [ ] Page 9: [Topic] - [Brief description]
- [ ] Page 10: [Topic] - [Brief description]
- [ ] Page 11: [Topic] - [Brief description]
- [ ] Page 12: [Topic] - [Brief description]
- [ ] Exercise: [To be determined after content complete]

### Research Summary

Key findings that inform this module:
- [Finding 1]
- [Finding 2]
- [Finding 3]

### Technical Details to Get Right

- [Specific command/syntax/feature to verify]
- [Version-specific behavior to note]
```

## Step 4: Append to research/notes.md

Add essential new findings to the Live Research Log (append only, one-liners):

```markdown
- [DATE] [FINDING] (source: URL)
```

## Step 5: Update Module Status

In editorial_plan.md, update the module status:

```markdown
| 1. Introduction to ASD | Planning complete | 0/12 | - |
```

Also update "Current Task" to:

```markdown
## Current Task

**Module [N], Page 1: [Topic]**
```

## STOP

After completing these steps, STOP. Do not begin writing content.

The next loop should use PROMPT.md to write Page 1.

## Output Checklist

Before stopping, verify:
- [ ] Module topics researched via subagents
- [ ] 12-page breakdown generated and makes sense
- [ ] editorial_plan.md updated with page plan
- [ ] research/notes.md appended with key findings (brief)
- [ ] Module status updated to "Planning complete"
- [ ] Current Task points to Page 1
