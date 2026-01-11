# Ralph Wiggum Technique - Writing Adaptation

This adapts the Ralph Wiggum autonomous coding loop for **writing projects**.

## Getting Started

**Use `INIT_PROMPT.md`** - Paste it into a conversation and it will interview you about your project, then generate all the files you need.

## How It Works

Same principle as Ralph for code: run an AI in a loop, one task at a time, with strong back pressure (editorial checks instead of tests).

```bash
while :; do cat PROMPT.md | claude ; done
```

### Two Modes

**Build Mode (PROMPT.md)** - Write content
- One section per loop
- Check style/consistency after writing
- Update editorial_plan when done

**Planning Mode (PLANNING_PROMPT.md)** - Audit and plan
- Find inconsistencies, placeholders, gaps
- Generate/refresh editorial_plan.md
- No new content written

## Concept Mapping

| Code | Writing |
|------|---------|
| Specifications | Outline |
| Tests / Types | Editorial checks, style compliance |
| fix_plan.md | editorial_plan.md |
| AGENT.md | WRITER.md |

## Back Pressure for Writing

Editorial checks catch:
- **Voice drift** - Does it match the style guide?
- **Terminology inconsistency** - Same terms used throughout?
- **Outline deviation** - Writing what was planned?
- **Placeholder text** - Any "[expand here]" left?
- **Fact errors** - Matches research?
- **Continuity breaks** - Names, dates consistent?

## Project Structure

```
project/
├── content/                    # Written content
├── outline/
│   ├── overview.md            # Goals, audience
│   └── structure.md           # Full outline (the "spec")
├── style/
│   ├── voice.md               # Tone, person, formality
│   └── terminology.md         # Consistent terms
├── research/
│   └── notes.md               # Facts, sources
├── editorial_plan.md          # Task list
├── WRITER.md                  # Tools and learnings
├── PROMPT.md                  # Main loop
└── PLANNING_PROMPT.md         # Planning loop
```

## Files in This Package

| File | Purpose |
|------|---------|
| `INIT_PROMPT.md` | **Start here** - Interactive setup |
| `PROMPT.md` | Main writing loop (template) |
| `PLANNING_PROMPT.md` | Planning/audit loop (template) |
| `WRITER.md` | Tools and learnings (template) |
| `editorial_plan.md` | Task list (template) |
| `outline/*` | Outline templates |
| `style/*` | Style guide templates |
| `research/*` | Research notes template |

## Key Principles

1. **One task per loop** - One section, not a whole chapter
2. **Fresh context each loop** - Load outline/style every time
3. **Trust the outline** - It's your spec
4. **Strong back pressure** - Check consistency after every write
5. **Eventual consistency** - More loops = better quality
