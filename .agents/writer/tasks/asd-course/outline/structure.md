# Agentic Software Development (ASD) - Course Structure

> Full outline / table of contents
> This is the source of truth for what gets written

## Overview

```
Total target: ~144,000 words (~144 pages at 1000 words/page)
Modules: 12 (one per session)
Duration: 4 weeks, 3 sessions per week
Pages per module: 12
Exercise per module: 1 (15-30 minutes)
```

---

## Week 1: Foundations

### Module 1: Introduction to Agentic Software Development

**Purpose:** Establish what ASD is, how it differs from traditional development, and set up both Claude Code and Codex. Students leave with working tools and first successful interactions.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Define Agentic Software Development and distinguish from autocomplete/copilot-style tools
- The mental model shift: directing vs. typing
- Overview of Claude Code and Codex - architectures, strengths, differences
- Installation and configuration of both tools
- First interactions - hello world level tasks to verify setup

### 1.1 What is Agentic Software Development?
- The spectrum from autocomplete to autonomous agents
- Why "vibe coding" undersells the skill involved
- How ASD changes the developer's role: architect, director, reviewer
- Comparison: traditional IDE workflow vs. agentic workflow

### 1.2 Claude Code and Codex: Two Approaches
- Claude Code architecture and philosophy
- Codex architecture and philosophy
- When to use which tool
- How they complement each other

### 1.3 Environment Setup
- Claude Code installation and authentication
- Codex installation and authentication
- IDE integrations and terminal setup
- Verifying successful installation

### 1.4 First Interactions
- Running your first Claude Code session
- Running your first Codex session
- Understanding the feedback loop
- Common first-timer mistakes to avoid

**Exercise 1:** Set up both tools and use each to add a simple feature to a small open source CLI tool. Compare the experience.

---

### Module 2: The Agent Mental Model

**Purpose:** Teach how AI coding agents perceive projects and how to structure projects for agent success. Introduce CLAUDE.md/agents.md files and project configuration.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- How agents "see" a codebase - what they can and cannot perceive
- The role of project documentation in agent effectiveness
- CLAUDE.md and agents.md files - structure and best practices
- Project configuration for optimal agent performance
- The conversation as collaboration, not command

### 2.1 How Agents Perceive Your Codebase
- File reading, searching, and navigation capabilities
- Context windows and their practical implications
- What agents infer vs. what they know
- The importance of explicit over implicit

### 2.2 Project Documentation for Agents
- Why READMEs written for humans fail agents
- CLAUDE.md file structure and purpose
- agents.md conventions and patterns
- Documenting architecture decisions, conventions, and gotchas

### 2.3 Configuring Your Project
- Project-level settings for Claude Code
- Codex configuration options
- Permission boundaries and safety rails
- Team configuration sharing

### 2.4 Conversation as Collaboration
- The back-and-forth nature of effective ASD
- When to provide more context vs. let the agent explore
- Building on previous interactions
- Session management strategies

**Exercise 2:** Take an existing project without agent documentation and create a comprehensive CLAUDE.md file. Test agent performance before and after.

---

### Module 3: Context Engineering Fundamentals

**Purpose:** Introduce context engineering as the core competency of ASD. Cover the basics of how to provide, manage, and optimize context for agent interactions.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Context engineering defined and distinguished from "prompting"
- The three types of context: project, conversation, and prompt
- Effective prompt construction patterns
- When context helps vs. overwhelms
- Measuring context quality

### 3.1 What is Context Engineering?
- Beyond prompting: the full context picture
- Why context engineering matters more than clever prompts
- The context hierarchy: project → conversation → prompt
- Common context failures and their symptoms

### 3.2 Project Context
- Files and folders that shape agent behavior
- Documentation as context
- Code organization and naming as implicit context
- Tool configurations and their contextual role

### 3.3 Conversation Context
- Building context through dialogue
- What persists vs. what fades
- Strategic context front-loading
- Recovery from context pollution

### 3.4 Prompt Construction
- Anatomy of an effective prompt
- Specificity vs. flexibility tradeoffs
- Prompt patterns that work (and why)
- Anti-patterns and prompt smells

**Exercise 3:** Given a complex feature request, construct three different prompts varying in context approach. Execute each and compare results.

---

## Week 2: Core Skills

### Module 4: Context Engineering Deep Dive

**Purpose:** Advanced context engineering techniques including conversation management, context windows, and optimization strategies.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Managing context across long sessions
- Context window mechanics and implications
- Strategic use of files for persistent context
- Multi-turn conversation strategies
- Context debugging techniques

### 4.1 Long Session Management
- Context accumulation and degradation
- Strategic conversation resets
- Summarization and continuation patterns
- When to start fresh vs. continue

### 4.2 Context Window Mechanics
- How context windows work in practice
- Prioritization within limited windows
- Techniques for context compression
- Tool-specific context handling

### 4.3 Persistent Context Strategies
- Using files to extend context
- Scratchpad patterns
- Task lists and progress tracking
- Documentation as ongoing context

### 4.4 Multi-Turn Strategies
- Planning multi-step interactions
- Checkpoint and validation patterns
- Error recovery across turns
- Building towards complex outcomes

**Exercise 4:** Complete a multi-file refactoring task across a 30+ turn conversation, applying context management techniques to maintain coherence.

---

### Module 5: Output Validation and Iteration

**Purpose:** Teach critical evaluation of agent output and effective iteration patterns. Build the judgment needed to accept, reject, or refine agent-generated code.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Reading and evaluating AI-generated code
- Common agent mistakes and how to spot them
- Effective feedback and correction patterns
- Knowing when to iterate vs. when to redirect
- Building trust calibration over time

### 5.1 Critical Evaluation of Generated Code
- What to look for in AI-generated code
- Common quality issues and patterns
- Security review considerations
- Performance implications
- Style and convention adherence

### 5.2 Spotting Agent Mistakes
- Categories of agent errors
- Hallucination patterns in code
- Logic errors vs. implementation errors
- When agents confidently produce wrong code

### 5.3 Effective Feedback Patterns
- How to correct without confusing
- Specific vs. general feedback
- Showing vs. telling
- Building on partial successes

### 5.4 Iteration vs. Redirection
- When to refine current approach
- When to step back and restart
- Recognizing rabbit holes
- Cost-benefit of iteration depth

**Exercise 5:** Review a set of agent-generated code samples, identify issues, provide feedback, and iterate to correct solutions.

---

### Module 6: Git Workflows for ASD

**Purpose:** Adapt version control practices for agentic development. Cover worktrees, branching strategies, and how Git workflows change when AI generates significant code.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Why traditional Git workflows need adaptation
- Git worktrees for parallel agent sessions
- Branching strategies for agent-assisted work
- Commit hygiene with AI-generated code
- Review workflows and attribution

### 6.1 Git Workflow Adaptations
- The pace change in ASD commits
- Granularity of commits with agent code
- Meaningful commit messages for agent work
- History readability concerns

### 6.2 Git Worktrees
- What worktrees are and why they matter for ASD
- Setting up worktrees for agent isolation
- Parallel task execution across worktrees
- Worktree cleanup and management

### 6.3 Branching Strategies
- Feature branch patterns for agent work
- Experimental branches and throwaway work
- Integration strategies
- Handling agent-generated merge conflicts

### 6.4 Review and Attribution
- Code review when AI wrote the code
- What reviewers should focus on
- Attribution practices and conventions
- Regulatory and compliance considerations

**Exercise 6:** Set up worktrees and complete parallel features on branches using agents, then integrate and resolve conflicts.

---

## Week 3: Enterprise Integration

### Module 7: Security, IP, and Compliance

**Purpose:** Address enterprise concerns head-on. Cover what can and cannot be sent to AI tools, data handling, IP implications, and compliance frameworks.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Data classification and handling
- What gets sent to AI services (and what doesn't)
- IP and licensing considerations
- Compliance frameworks and ASD
- Organizational policy development

### 7.1 Data Handling and Classification
- What data leaves your environment
- Local vs. cloud processing
- Sensitive data identification
- Redaction and sanitization techniques

### 7.2 What Gets Sent to AI Services
- Understanding the data flow
- Claude Code data handling
- Codex data handling
- Audit trails and logging

### 7.3 IP and Licensing Considerations
- Ownership of AI-generated code
- Training data implications
- License compatibility questions
- Protecting proprietary information

### 7.4 Compliance Frameworks
- SOC 2 implications
- GDPR considerations
- Industry-specific regulations
- Building compliant workflows

**Exercise 7:** Audit a project for compliance readiness with ASD tools. Identify sensitive data, create handling policies, and configure tools appropriately.

---

### Module 8: Code Review and QA with AI Assistance

**Purpose:** Integrate AI tools into code review and quality assurance workflows. Cover how review practices change and how to use agents for testing.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Code review when AI wrote the code
- Using agents as review assistants
- AI-assisted test generation
- Quality gates and automation
- Balancing speed with rigor

### 8.1 Reviewing AI-Generated Code
- What changes in code review
- Focus areas for AI-generated code
- Red flags specific to agent output
- Review checklist adaptations

### 8.2 Agents as Review Assistants
- Using agents to pre-review code
- Automated consistency checking
- Pattern enforcement with agents
- Limitations of agent review

### 8.3 AI-Assisted Test Generation
- Generating test cases with agents
- Test coverage considerations
- Edge case identification
- Test maintenance strategies

### 8.4 Quality Gates and Automation
- CI/CD integration patterns
- Automated checks for agent code
- Gating strategies
- Metrics and monitoring

**Exercise 8:** Implement a code review workflow using agents for pre-review, then conduct human review with appropriate focus areas.

---

### Module 9: Working with Existing Codebases

**Purpose:** Apply ASD to real-world legacy and existing codebases. Cover techniques for understanding, navigating, and modifying code you didn't write.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Using agents to understand unfamiliar code
- Building context for legacy systems
- Safe modification strategies
- Incremental modernization with agents
- Documentation generation

### 9.1 Codebase Exploration with Agents
- Querying codebases effectively
- Building mental models through dialogue
- Mapping architectures and dependencies
- Finding undocumented conventions

### 9.2 Building Context for Legacy Systems
- Documentation archaeology
- Creating agent-friendly documentation
- Handling outdated or missing docs
- Progressive context building

### 9.3 Safe Modification Strategies
- Minimal change principles
- Regression risk management
- Testing strategies for unfamiliar code
- Rollback planning

### 9.4 Incremental Modernization
- Prioritizing modernization efforts
- Agent-assisted refactoring at scale
- Managing technical debt with AI
- Documentation as you go

**Exercise 9:** Take an unfamiliar open source codebase, use agents to understand it, then implement a non-trivial feature.

---

## Week 4: Advanced & Mastery

### Module 10: MCP Servers

**Purpose:** Introduce the Model Context Protocol and how MCP servers extend agent capabilities. Cover setup, usage, and custom server development.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- What MCP servers are and how they work
- Available MCP servers and their capabilities
- Setting up and configuring MCP servers
- Building custom MCP servers
- Security considerations for MCP

### 10.1 Understanding MCP
- Model Context Protocol fundamentals
- How MCP extends agent capabilities
- Architecture of MCP servers
- The MCP ecosystem

### 10.2 Using Existing MCP Servers
- Database access servers
- API integration servers
- File system extensions
- Utility servers

### 10.3 MCP Server Setup
- Installation and configuration
- Permission management
- Multiple server coordination
- Debugging MCP issues

### 10.4 Building Custom MCP Servers
- When to build custom servers
- Server development patterns
- Testing MCP servers
- Security best practices

**Exercise 10:** Set up multiple MCP servers and use them to complete a task that requires external data access (database query, API call, etc.).

---

### Module 11: Agent Skills and Advanced Automation

**Purpose:** Cover advanced agent capabilities including custom skills, automation patterns, and orchestrating complex workflows.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- Understanding and using agent skills
- Creating custom skills
- Multi-agent orchestration patterns
- Automation workflows with agents
- Monitoring and observability

### 11.1 Agent Skills
- What skills are and how they work
- Built-in skills inventory
- Skill composition patterns
- When to use skills vs. direct interaction

### 11.2 Custom Skill Development
- Designing effective skills
- Skill implementation patterns
- Testing and validation
- Skill sharing and distribution

### 11.3 Multi-Agent Orchestration
- Coordinating multiple agents
- Task decomposition strategies
- Parallel execution patterns
- Result aggregation

### 11.4 Automation Workflows
- Building repeatable agent workflows
- CI/CD integration with agents
- Scheduled agent tasks
- Error handling and recovery

**Exercise 11:** Create a custom skill and use it as part of an automated workflow that handles a recurring development task.

---

### Module 12: Judgment, Limitations, and Personal Workflow

**Purpose:** Build mature judgment about when and how to use ASD. Cover limitations honestly, develop personal workflow patterns, and establish ongoing learning practices.

**Target length:** 12 pages (~12,000 words)

**Key points:**
- When NOT to use agentic tools
- Understanding and working around limitations
- Building your personal ASD workflow
- Staying current as tools evolve
- The future of agentic development

### 12.1 When Traditional Approaches Win
- Tasks where agents struggle
- Context that can't be conveyed
- Time/benefit analysis
- Hybrid approaches

### 12.2 Understanding Limitations
- Current capability boundaries
- Failure modes and their signatures
- Reliability considerations
- The confidence calibration problem

### 12.3 Personal Workflow Development
- Auditing your current workflow
- Identifying high-impact integration points
- Building habits and muscle memory
- Measuring your own productivity

### 12.4 Continuous Learning
- Following tool evolution
- Community resources and practices
- Experimentation frameworks
- The changing landscape

**Exercise 12:** Design and document your personal ASD workflow. Apply it to a real task, then retrospective and refine.

---

## Appendices

### Appendix A: Tool Reference
- Claude Code command reference
- Codex command reference
- Common configuration options
- Troubleshooting guide

### Appendix B: Exercise Repository Index
- List of all exercise repositories
- Setup instructions
- Exercise variations and extensions

### Appendix C: Sample CLAUDE.md Files
- Templates for different project types
- Annotated examples
- Common patterns

---

## Dependencies

> Which sections depend on others being complete first?

| Section | Depends On | Reason |
|---------|------------|--------|
| Module 2 | Module 1 | Requires tools to be set up |
| Module 3 | Module 2 | Builds on mental model |
| Module 4 | Module 3 | Extends context fundamentals |
| Module 5 | Module 3 | Requires context understanding |
| Module 6 | Module 1-3 | Requires working agent skills |
| Module 7 | Module 1-6 | Enterprise overlay on core skills |
| Module 8 | Module 5, 6 | Builds on validation and git |
| Module 9 | Module 1-6 | Applies all core skills |
| Module 10 | Module 1-6 | Advanced extension |
| Module 11 | Module 10 | Builds on MCP understanding |
| Module 12 | All modules | Synthesis and reflection |

## Writing Order Recommendation

1. Module 1 - Foundational setup content
2. Module 2 - Mental model establishment
3. Module 3 - Context fundamentals
4. Module 4 - Context deep dive
5. Module 5 - Validation skills
6. Module 6 - Git adaptations
7. Module 7 - Security/compliance
8. Module 8 - Review/QA
9. Module 9 - Legacy codebases
10. Module 10 - MCP servers
11. Module 11 - Advanced skills
12. Module 12 - Synthesis and judgment
