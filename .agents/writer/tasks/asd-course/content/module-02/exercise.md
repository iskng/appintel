---
title: "Exercise: Creating CLAUDE.md for an Existing Project"
module: 2
type: "exercise"
duration: "25-30 minutes"
repository: "https://github.com/Stevenic/vectra"
---

## Objective

Apply the agent mental model concepts from this module by creating a CLAUDE.md file for a real open source project.
This exercise reinforces the core skill of context engineering: understanding what agents need to know versus what they can infer, and expressing that knowledge in a format that maximizes agent effectiveness.

By completing this exercise, you will:

- Experience how agents navigate an unfamiliar codebase without guidance
- Create a CLAUDE.md file following the WHAT/WHY/HOW framework
- Observe the measurable difference in agent performance with proper documentation
- Practice the discipline of concise, high-signal documentation

## Repository

**Vectra** is a local vector database for Node.js with file-based storage.
It provides a lightweight alternative to cloud vector databases, making it ideal for applications requiring local-only data storage or offline operation.

This repository is ideal for this exercise because:

- Clear, focused purpose that benefits from explicit documentation
- TypeScript codebase with standard npm tooling
- Contains multiple directories (src/, bin/, samples/) requiring structural explanation
- Does not have existing CLAUDE.md or AGENTS.md documentation
- Active maintenance with recent commits

## Setup

1. Clone the repository to a working directory:

```bash
git clone https://github.com/Stevenic/vectra.git
cd vectra
```

2. Install dependencies:

```bash
npm install
```

3. Verify the build works:

```bash
npm run build
```

4. Explore the project structure:

```bash
ls -la
ls src/
```

Note the main directories: `src/` for source code, `bin/` for CLI tools, `samples/` for examples, and `indexes/` for sample data.

## Part 1: Baseline test without CLAUDE.md

Before creating documentation, observe how an agent performs without project-specific guidance.

Start a Claude Code session:

```bash
claude
```

Ask the agent to perform these tasks (note the results):

**Task A: Understanding the codebase**

```
What is the architecture of this project? What are the main components and how do they interact?
```

Observe: Does the agent accurately identify the core abstractions (LocalIndex, LocalDocumentIndex)?
Does it understand the relationship between vector storage and metadata?

**Task B: Making a simple change**

```
Add a new method to LocalIndex called `count()` that returns the number of items in the index.
```

Observe: Does the agent find the right file?
Does it follow existing patterns (TypeScript conventions, error handling style)?
Does it know how to verify the change works?

Record your observations.
Note any hesitation, incorrect assumptions, or need for clarification.
These gaps represent the inference boundary what the agent cannot determine from code alone.

## Part 2: Create CLAUDE.md

Based on your exploration and the gaps you observed, create a CLAUDE.md file in the repository root.

Use the WHAT/WHY/HOW framework from the module:

### Gather the WHAT

Examine the project to determine:

- What is the tech stack? (Check package.json, tsconfig.json)
- What are the key dependencies?
- What commands are available? (Check package.json scripts)

### Understand the WHY

Look for architectural decisions:

- Why is the index stored in a specific format?
- Why are there multiple index types (LocalIndex vs LocalDocumentIndex)?
- What assumptions does the project make about use cases?

### Document the HOW

Identify the workflows:

- How does someone build the project?
- How do they run tests?
- How do they verify changes work?

### Write the file

Create `CLAUDE.md` in the repository root.
Aim for 50-80 lines.
Follow the template from Module 2, Page 6.

A starting structure:

```markdown
# Vectra

[One-sentence description]

## Tech Stack
- Language: TypeScript [version from package.json]
- Runtime: Node.js
- Key dependencies: [list from package.json]

## Commands
- `npm run build`: [description]
- `npm run test`: [description]
- [other relevant commands]

## Structure
- `src/`: [purpose]
- `bin/`: [purpose]
- `samples/`: [purpose]
- `indexes/`: [purpose]

## Architecture
[Key concepts: LocalIndex, LocalDocumentIndex, metadata handling, vector storage format]

## Code Patterns
[Conventions you noticed in the codebase]

## IMPORTANT: Do Not
[Any restrictions or sensitive areas]

## Verification
[What should be checked after making changes]
```

## Part 3: Test with CLAUDE.md

Start a fresh Claude Code session (use `/clear` or restart):

```bash
claude
```

Repeat the same tasks from Part 1:

**Task A: Understanding the codebase**

```
What is the architecture of this project? What are the main components and how do they interact?
```

Compare: Is the response faster?
More accurate?
Does it mention concepts from your CLAUDE.md?

**Task B: Making a simple change**

```
Add a new method to LocalIndex called `count()` that returns the number of items in the index.
```

Compare: Does the agent follow the patterns you documented?
Does it know how to verify the change?

## Part 4: Iterate and improve

Based on the second test:

1. Did the agent miss anything important?
   Add it to CLAUDE.md.

2. Did the agent follow all your guidance?
   If not, rephrase unclear instructions.

3. Was any content in CLAUDE.md ignored or redundant?
   Remove it to reduce token overhead.

Run one more test task to verify improvements:

```
Add a CLI command to the bin/ tools that displays index statistics (count, last modified, size on disk).
```

This more complex task tests whether your CLAUDE.md provides sufficient context for multi-file changes.

## Success Criteria

- [ ] CLAUDE.md file created in repository root
- [ ] File length between 50-80 lines (not too sparse, not bloated)
- [ ] Includes all essential sections: tech stack, commands, structure, patterns
- [ ] Includes at least one "Do Not" restriction
- [ ] Includes verification steps
- [ ] Second test shows measurable improvement in agent accuracy or confidence
- [ ] At least one iteration cycle completed based on testing results

## Reflection Questions

After completing the exercise, consider:

1. **Inference boundary:** What information did the agent need explicitly that it could not infer from the code?
   How did this match or differ from your expectations?

2. **Token economy:** Looking at your final CLAUDE.md, is there anything you could remove without losing agent effectiveness?
   Is there anything you wish you had added?

3. **Maintenance burden:** If this project's structure changed (new directory, renamed command), how would you update CLAUDE.md?
   Is your file organized to make updates straightforward?

4. **Transferability:** Would your CLAUDE.md work for other developers on the team?
   Does it assume knowledge that should be explicit?

5. **Tool comparison:** If you have access to Codex, try the same exercise using AGENTS.md instead.
   What differences do you notice in how the tools consume project documentation?

## Extension (Optional)

If time permits, explore these advanced patterns:

**Path-specific rules:** Create `.claude/rules/api.md` with specialized guidance for the `src/` directory using YAML frontmatter with the `paths:` field.

**Import mechanism:** Move the architecture section to a separate `docs/architecture.md` file and reference it from CLAUDE.md using `@docs/architecture.md` syntax.
Test whether the agent retrieves it when relevant.

**Verification loop:** Add a custom slash command in `.claude/commands/verify.md` that runs the full verification sequence.
Test invoking it with `/project:verify`.
