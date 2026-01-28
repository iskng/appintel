---
title: "What Agents Can Infer Versus What They Need"
module: 2
page: 3
section: "2.1"
topic: "Code patterns agents detect automatically; implicit vs explicit context; when documentation is essential"
---

## What agents can infer versus what they need

The previous sections examined how agents navigate codebases and how context windows constrain that navigation.
This section addresses a more subtle question: given what agents can see, what can they reliably figure out on their own, and what requires explicit documentation?

The distinction matters because providing too little context leads to incorrect assumptions and wasted iterations, while providing too much context dilutes signal, consumes token budget, and triggers the lost-in-the-middle effect discussed previously.
Effective ASD requires understanding where the boundary lies.

### What agents infer reliably

Agents demonstrate strong capabilities in detecting certain categories of information directly from code.

**Technical structure and dependencies** are generally well-understood.
Reading `package.json`, `requirements.txt`, `Cargo.toml`, or `go.mod` tells agents what frameworks and libraries are in use.
Import statements reveal relationships between files.
Directory hierarchies suggest architectural patterns components in `src/components/`, services in `src/services/`, tests in `tests/` or `__tests__/`.

Agents use these signals effectively.
Asking Claude Code to "add a new API endpoint" in a project with Express routes in `src/routes/` produces code following that convention without explicit instruction.

**Syntax and language patterns** present no challenge.
Agents understand language syntax, standard library functions, and common idioms for major programming languages.
They recognize async/await patterns, class hierarchies, interface implementations, and decorator usage.
This baseline competence derives from training on vast amounts of code.

**Testing conventions** are often inferable from existing tests.
Agents examine test files to determine which framework is in use (Jest, pytest, Go testing, etc.), how assertions are written, what mocking patterns are established, and how test files are named and organized.
Given a project with existing tests, agents generally match that style when generating new tests.

**Code patterns already present in the codebase** guide agent output.
If error handling consistently uses a custom `AppError` class, agents tend to follow that pattern.
If logging always goes through a `logger` singleton, new code often does the same.
Consistency in existing code produces consistency in generated code.

### The inference boundary

The reliable inference capabilities above share a common characteristic: they involve information directly visible in the code.
Agents can detect what is present.
They struggle to infer what is absent, implicit, or external to the repository.

**Business logic and domain rules** cannot be inferred.
Nothing in the code explains that orders over $10,000 require manager approval, that certain product combinations are prohibited by regulatory requirements, or that a specific customer has a negotiated exception to standard pricing.
These rules exist in business processes, legal agreements, or institutional knowledge not in source files.

Research confirms this limitation.
A 2025 industry survey found that 65% of developers report AI missing relevant context during refactoring tasks, with similar rates for test generation and code review.
The missing context is almost always domain knowledge that cannot be extracted from code analysis.

**Architectural decisions and their rationale** are partially visible but often misleading.
Agents can see that the codebase uses event sourcing or that services communicate via message queues.
They cannot see why those choices were made, what alternatives were considered and rejected, or what constraints drove the design.
Without that context, agents may suggest changes that technically work but violate implicit architectural principles.

Consider a project using eventual consistency for specific operations.
The code shows asynchronous message handling, but nothing explains which operations must remain eventually consistent versus which can become strongly consistent.
An agent optimizing for directness might introduce direct database calls that work in testing but cause subtle production issues.

**Team conventions and preferences** vary from obvious to invisible.
Some conventions are enforced by linters and formatters agents discover these when attempting changes that fail automated checks.
Other conventions exist only in team knowledge: "we avoid that library because of licensing concerns," "authentication changes require security team review," "this module is scheduled for deprecation."

**External dependencies and integration contracts** present particular challenges.
Agents can read API client code but cannot infer rate limits, SLA requirements, authentication quirks, or vendor-specific behaviors learned through production experience.
Third-party service documentation may not exist in the repository, and even when it does, it may be outdated.

### The new hire analogy

A useful mental model: every agent session begins with the knowledge of a brand-new hire who has carefully read all provided onboarding materials but has no institutional history.

This hire:
- Understands the programming languages in use
- Can navigate the repository structure
- Reads and follows documented conventions
- Produces syntactically correct code matching existing patterns
- Lacks knowledge of past failures, implicit agreements, or business context

Unlike human hires who accumulate institutional knowledge over time, agents reset to this baseline with each new session.
Corrections made in one conversation do not persist to the next unless explicitly documented.
A mistake corrected on Monday will recur on Wednesday unless the correction was added to CLAUDE.md or equivalent documentation.

This characteristic explains why some teams see consistent productivity gains while others experience frustration.
The teams succeeding have typically invested in documenting the context that agents cannot infer not comprehensive documentation of everything, but targeted documentation of what agents specifically need to know.

### Categories of essential documentation

Given the inference boundary described above, certain categories of information require explicit documentation for agents.

**Domain-specific rules and constraints:**
- Business logic that cannot be derived from code structure
- Regulatory requirements affecting implementation choices
- Customer-specific customizations or exceptions
- Industry terminology that differs from common usage

**Architectural boundaries and intentions:**
- Which patterns are intentional versus accidental
- Where flexibility exists versus where consistency is mandatory
- Performance constraints discovered through production operation
- Security boundaries and data sensitivity classifications

**Tool and workflow preferences:**
- Preferred libraries when multiple options exist
- Build and test commands specific to the project
- Development environment requirements
- CI/CD pipeline expectations

**Historical context:**
- Past approaches that failed and why
- Technical debt and its planned resolution
- Deprecated patterns that should not be extended
- Known issues awaiting fixes

The next section examines why traditional READMEs written for human developers often fail to serve agents, and what agent-oriented documentation looks like in practice.

### Practical implications

Understanding the inference boundary changes how developers work with agents.

**Verify inferences on novel territory.**
When agents work within established patterns on well-documented codebases, their inferences are generally reliable.
When the task involves business logic, architectural decisions, or external integrations, explicit verification becomes essential.
Asking "what assumptions are you making about X?" before implementation can surface misunderstandings early.

**Document at the point of confusion.**
When an agent makes an incorrect assumption, the immediate fix is correction.
The durable fix is documentation.
Adding the clarification to CLAUDE.md or AGENTS.md prevents the same mistake across future sessions.

**Distinguish signal from noise.**
Not everything agents cannot infer needs documentation.
Standard programming practices, common framework patterns, and well-known libraries do not require explanation.
Focus documentation on what is specific to this project, this team, this domain.

**Accept the iteration cost for novel domains.**
Agents entering unfamiliar territory new business domains, unusual architectures, specialized requirements require more back-and-forth.
This is not a failure of the tool.
It reflects the fundamental limitation that inference from code can only go so far.
