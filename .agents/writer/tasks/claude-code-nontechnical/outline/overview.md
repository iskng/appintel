# Claude Code for Non-Developers - Course Overview

## Project Structure

Content lives in `courses/claude-code-nontechnical/content/docs/` (a separate Fumadocs/Next.js site, independent from the root Astro/Starlight ASD course).

```
courses/claude-code-nontechnical/
├── content/docs/           # WRITE CONTENT HERE
│   ├── index.mdx           # Course intro page
│   ├── meta.json           # Root sidebar ordering
│   └── module-01/
│       ├── index.mdx       # Module overview
│       ├── 01-topic.mdx    # Numbered pages
│       └── meta.json       # Module sidebar ordering
├── app/                    # Next.js app (do not edit for content)
├── lib/                    # Source loader config
└── package.json            # Run with: cd courses/claude-code-nontechnical && bun dev
```

## Purpose

A practical guide teaching non-developers (product managers, designers, analysts, marketers, operations teams, founders) how to use Claude Code as a powerful tool for their work. The course demystifies the terminal, builds confidence with AI-assisted workflows, and shows how non-technical professionals can accomplish tasks that previously required a developer.

## Goals

1. **Primary Goal:** Enable non-developers to install, configure, and use Claude Code confidently for real work tasks - from data analysis to automation to building simple tools
2. **Secondary Goal:** Build the mental model for how to communicate effectively with Claude Code, including what it can and cannot do
3. **Tertiary Goal:** Develop independence so learners can solve new problems with Claude Code without needing a developer to help

## Non-Goals

1. This is not a programming course - learners do not need to become developers
2. This is not about building production software or shipping apps to users
3. This is not a comprehensive AI/ML course
4. This is not about replacing developers - it's about augmenting non-technical roles
5. This is not about other AI tools (ChatGPT, Copilot, etc.) - focus is Claude Code specifically

## Target Audience

**Primary audience:** Non-developer professionals

- Background: Comfortable using computers daily. May use spreadsheets, project management tools, design tools, analytics platforms. Little to no experience with the terminal, command line, or programming. May have used ChatGPT or similar chat-based AI tools.
- Goals: Automate repetitive tasks. Analyze data without waiting for engineering. Build simple internal tools or prototypes. Reduce dependency on engineering teams for small tasks. Understand what's possible so they can collaborate better with developers.
- Context: Work in roles where technical tasks create bottlenecks. Want practical skills, not theory. Need confidence-building as much as capability-building.

**Secondary audience:** Technical-adjacent roles (QA testers, technical writers, data analysts) who want to expand their capabilities with Claude Code.

## Success Criteria

1. Learner can install and launch Claude Code on their machine
2. Learner can navigate basic terminal operations with confidence
3. Learner can use Claude Code to analyze data files (CSV, JSON, etc.)
4. Learner can use Claude Code to automate repetitive file/text tasks
5. Learner can use Claude Code to build simple scripts and tools for their own use
6. Learner can troubleshoot common issues independently
7. Learner understands when Claude Code is the right tool vs. when to ask a developer
8. All modules have complete written content
9. All exercises are practical, real-world scenarios from non-developer workflows

## Constraints

| Constraint | Value | Rationale |
|------------|-------|-----------|
| Modules | 8-10 | Enough depth without overwhelming a non-technical audience |
| Pages per module | 8-10 | Shorter than ASD course - less technical density |
| Exercise duration | 10-20 minutes | Shorter, more guided exercises |
| Prerequisites | None (beyond basic computer use) | Must be truly accessible |
| Reading level | Professional non-technical | No assumed programming knowledge |

## Key Messages

1. **You don't need to be a developer to use Claude Code.** The terminal is just a text interface, and Claude Code does the hard parts for you.

2. **Talk to it like a colleague, not a computer.** Claude Code understands natural language. Describe what you want in plain terms.

3. **Start small, build confidence.** Every expert started by asking Claude Code to do one small thing. Stack those small wins.

4. **It's okay to not understand the code.** Claude Code can explain what it's doing. Focus on whether the result is what you wanted, not how it got there.

5. **Know your boundaries.** Some tasks need a real developer. Learning when to hand off is a skill, not a failure.

## Tone Summary

Encouraging, clear, and practical. Written as a patient expert helping a smart colleague learn a new tool. Avoids jargon or explains it immediately when unavoidable. Uses concrete examples from non-developer workflows (not programming scenarios). Never condescending - respects the audience's expertise in their own domain.
