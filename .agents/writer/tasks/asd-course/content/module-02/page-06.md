---
title: "Writing Effective CLAUDE.md Content"
module: 2
page: 6
section: "2.2"
topic: "What to include (commands, conventions, gotchas); what to exclude; templates and examples"
---

## Writing effective CLAUDE.md content

Understanding the mechanics of CLAUDE.md the hierarchy, the token budget, the instruction limits is necessary but insufficient.
The harder question is what to actually write in these files.
Given a budget of roughly 150-200 instructions before cognitive saturation sets in, every line must earn its place.
This section examines what content maximizes agent effectiveness and what content wastes precious tokens.

### The WHAT, WHY, HOW framework

Effective CLAUDE.md files organize around three questions: what the project is, why components exist, and how to work with them.

**WHAT** establishes the technical reality.
This includes the framework, language, and critical dependencies with their versions.
An agent cannot reliably generate Next.js 14 App Router code if it assumes Pages Router conventions, or produce valid TypeScript if it does not know the tsconfig strictness settings.

**WHY** provides architectural rationale the context that falls squarely in the inference boundary explored earlier.
Why does the API layer use a specific authentication pattern?
Why are certain directories structured the way they are?
This context prevents agents from making technically valid changes that violate unstated architectural decisions.

**HOW** documents the workflows that matter: build commands, test commands, development servers, and deployment patterns.
Agents cannot discover that `pnpm run build:staging` exists by reading code they need explicit instruction.

### What to include

The highest-value content addresses what agents cannot infer.

**Essential commands with descriptions.**
Agents frequently need to verify their work, and providing the exact commands prevents them from guessing or asking.

```markdown
# Commands
- `npm run build`: Build production bundle
- `npm run typecheck`: Run TypeScript compiler (no emit)
- `npm run test`: Run full test suite with coverage
- `npm run test:unit -- path/to/test.ts`: Run single test file
- `npm run lint:fix`: Auto-fix linting issues
```

Including the single-test syntax is particularly valuable.
Agents running verification loops should target specific tests rather than executing the full suite, both for speed and to avoid context pollution from irrelevant failures.

**Critical code patterns.**
Document conventions that differ from defaults or common assumptions.
This is not about documenting everything it is about documenting the surprising.

```markdown
# Code patterns
- Use ES modules (import/export), not CommonJS (require)
- Destructure imports: `import { foo } from 'bar'` not `import bar from 'bar'`
- All new components must be function components with hooks
- Prefer arrow functions for component definitions
- API responses always wrapped in `Result<T, Error>` type
```

Notice the specificity: "Destructure imports" with an example is actionable.
"Follow best practices" is not.

**Project structure with purpose.**
Map key directories to their responsibilities.
This is especially critical for monorepos or non-standard layouts.

```markdown
# Structure
- `src/app/`: Next.js App Router pages and layouts
- `src/components/`: Reusable React components (organized by domain)
- `src/lib/`: Core utilities, API clients, shared types
- `src/server/`: Server-only code (database, auth, external APIs)
- `tests/`: Integration and e2e tests (unit tests colocated with source)
```

**Explicit boundaries and prohibitions.**
As established in the previous section, telling agents what NOT to do is as important as telling them what to do.

```markdown
# IMPORTANT: Do not modify
- `src/legacy/`: Deprecated code pending removal (do not extend or fix)
- `migrations/`: Database migrations must be created via CLI, never manually
- `.env*`: Never read or reference environment files

# Restrictions
- Do not commit directly to main branch
- Do not add dependencies without explicit approval
- Do not modify shared types without updating all consumers
```

The `IMPORTANT` emphasis is deliberate.
Research suggests agents attend more to emphasized instructions.

**Verification requirements.**
Establish what the agent should do after making changes.

```markdown
# Before completing any task
1. Run `npm run typecheck` and resolve all errors
2. Run affected tests: `npm run test:unit -- <changed-files>`
3. Ensure `npm run lint` passes (auto-fix with `npm run lint:fix`)
```

This creates the verification loop that dramatically improves output quality.
As Boris Cherny notes, "If Claude has that feedback loop, it will 2-3x the quality of the final result."

### What to exclude

Equally important is recognizing what does not belong in CLAUDE.md.
Token budget is finite, and irrelevant content dilutes signal.

**Style rules enforceable by linters.**
Never send an agent to do a linter's job.
If ESLint, Prettier, or another tool can enforce a rule deterministically and instantly, do not waste instruction budget documenting it.
Write "Run `npm run lint:fix` after changes" instead of cataloging every formatting rule.
The linter is faster, cheaper, and more reliable than hoping the agent remembers spacing preferences.

**Code snippets that become outdated.**
Embedding actual code in CLAUDE.md creates a maintenance burden and a source of contradictions.
When the code changes, the CLAUDE.md snippet becomes stale guidance that conflicts with the actual implementation.
Prefer pointers: "See `src/lib/api/client.ts` for the standard API client pattern" rather than pasting the pattern inline.

**Comprehensive API documentation.**
Large documentation dumps overwhelm context.
If the agent needs reference material for a specific task, it can retrieve it through navigation tools.
CLAUDE.md should orient and constrain, not serve as an encyclopedia.

**Task-specific instructions.**
Instructions that apply only to certain types of work should not consume permanent token budget.
Create separate files in a documentation directory and reference them:

```markdown
# Task documentation
For detailed guidance, see:
- `docs/agent/testing.md`: Testing patterns and fixtures
- `docs/agent/database.md`: Migration and query conventions
- `docs/agent/api.md`: Endpoint design and error handling
```

This progressive disclosure pattern keeps the always-present CLAUDE.md lean while making detailed guidance available on demand.

**Redundant context.**
Information that Claude Code already knows general programming best practices, language syntax, well-documented framework behavior wastes tokens.
Focus on what is specific to this project.

### Template: minimal effective CLAUDE.md

Production CLAUDE.md files in mature teams average 485-535 words.
Some highly effective files are under 60 lines.
The following template captures essential sections while remaining concise:

```markdown
# Project Name
[One-sentence description of what this project does]

# Tech Stack
- Framework: [Name] [Version]
- Language: [Name] [Version]
- Key dependencies: [List critical libraries]

# Commands
- `[build command]`: [Description]
- `[test command]`: [Description]
- `[dev command]`: [Description]
- `[lint command]`: [Description]

# Structure
- `[directory]`: [Purpose]
- `[directory]`: [Purpose]

# Code Patterns
- [Pattern 1 - specific and actionable]
- [Pattern 2 - specific and actionable]

# IMPORTANT: Do Not
- [Prohibition 1]
- [Prohibition 2]

# Verification
Before completing: [Required checks]
```

This template fits within 50-60 lines when populated, well within the optimal range.
Teams can extend it as needed, but the core structure ensures critical information is present.

### Advanced patterns

**Skills-based organization.**
Large projects benefit from extracting detailed guidance into skill files.
Metabase's CLAUDE.md illustrates this pattern:

```markdown
# Skills
For detailed guidance, see `.claude/skills/`:
- `clojure-write`: Clojure development with REPL-driven workflow
- `typescript-write`: TypeScript development and best practices
- `docs-write`: Documentation with project style guide
```

The root CLAUDE.md remains brief while pointing to comprehensive domain-specific guidance.

**Path-specific rules.**
For codebases where different directories have different conventions, use the `.claude/rules/` directory with YAML frontmatter:

```markdown
---
paths:
  - "src/api/**/*.ts"
---

# API Development Rules
- All endpoints must include input validation with zod
- Error responses follow RFC 7807 Problem Details format
- Rate limiting required for public endpoints
```

These rules load automatically when the agent works in matching paths, avoiding context pollution when working elsewhere.

### Evolving the file over time

CLAUDE.md is not write-once documentation.
The most effective files evolve through use.

When an agent makes a mistake repeatedly, add a rule addressing that specific failure.
When you find yourself repeatedly correcting the same issue in code review, that correction belongs in CLAUDE.md.
The "document at the point of confusion" principle from earlier applies directly: each correction is a candidate for permanent documentation.

Periodically audit the file.
Are instructions being followed?
Some teams run their CLAUDE.md through Claude itself to identify ambiguities or contradictions.
Remove guidance that no longer applies or that agents consistently ignore despite clear wording the latter suggests the instruction may be too vague or conflicting with other guidance.

### Practical implications

Writing effective CLAUDE.md content requires discipline: resisting the urge to document everything in favor of documenting what matters.
The goal is not comprehensive coverage but high-signal guidance that shifts agent behavior toward project-specific correctness.

A well-crafted CLAUDE.md transforms every agent session.
Rather than starting with generic knowledge and gradually discovering project conventions through trial and error, the agent begins with curated context that reflects accumulated team knowledge.
This is the practical implementation of crossing the inference boundary explicitly providing what cannot be inferred.

The next section examines AGENTS.md and the emerging cross-tool conventions that enable similar benefits across different AI coding tools.
