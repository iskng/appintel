# Claude Code for Non-Developers - Course Structure

> Full outline / table of contents
> This is the source of truth for what gets written

## Overview

```
Total target: ~60,000-80,000 words (~80 pages at ~800 words/page)
Modules: 8
Pages per module: 8-10
Exercise per module: 1 (10-20 minutes)
```

---

## Part 1: Getting Started

### Module 1: Welcome to Claude Code

**Purpose:** Demystify Claude Code and the terminal. Get learners from zero to a working installation with their first successful interaction. Address the fear factor head-on.

**Target length:** 8-10 pages

**Key points:**
- What Claude Code is and why it matters for non-developers
- The terminal is not scary - it's just a text-based way to talk to your computer
- Installation walkthrough (macOS, Windows, Linux)
- Your first conversation with Claude Code
- The difference between Claude Code and ChatGPT/Claude.ai

### 1.1 Why Claude Code for non-developers?
- What Claude Code can do that chat-based AI cannot
- Real examples: the product manager who built a dashboard, the analyst who automated reports
- The superpowers it unlocks for your role

### 1.2 The terminal: your new workspace
- What the terminal actually is
- Opening the terminal on your machine
- Basic navigation: where am I, what's here, how do I move around
- It's just text - nothing you type can break your computer (with caveats)

### 1.3 Installing Claude Code
- Step-by-step installation (macOS)
- Step-by-step installation (Windows)
- Setting up your Anthropic account
- Verifying it works

### 1.4 Your first conversation
- Starting Claude Code
- Asking it to do something simple
- Understanding what happened
- The feedback loop: ask, review, refine

**Exercise 1:** Install Claude Code and use it to organize a messy folder of files on your desktop (rename, sort into subfolders by type).

---

### Module 2: Thinking in Conversations

**Purpose:** Build the mental model for how to communicate with Claude Code effectively. Cover what it can see, how to give good instructions, and how to iterate on results.

**Target length:** 8-10 pages

**Key points:**
- Claude Code works in your project folder - it can see and edit files
- How to describe what you want in plain language
- Reviewing what Claude Code did and asking for changes
- When to start a new conversation vs. continue

### 2.1 What Claude Code can see and do
- The working directory concept (simplified)
- Files it can read, create, edit, and delete
- Commands it can run
- What it cannot access (internet caveats, other computers, etc.)

### 2.2 Giving good instructions
- Be specific about what you want
- Describe the outcome, not the implementation
- Providing examples of what you want
- The "explain it to a colleague" test

### 2.3 Reviewing and refining
- Always check the result
- How to ask for changes
- When the result is close but not quite right
- When to start over vs. iterate

### 2.4 Managing conversations
- When conversations get long and confused
- Starting fresh for new tasks
- Keeping context: what to tell Claude Code about your project
- The CLAUDE.md file (simplified)

**Exercise 2:** Use Claude Code to rewrite a block of jargon-heavy text into plain language, iterating through three rounds of feedback until it's right.

---

## Part 2: Practical Skills

### Module 3: Working with Data

**Purpose:** The highest-value use case for most non-developers. Cover analyzing, transforming, and visualizing data with Claude Code.

**Target length:** 8-10 pages

**Key points:**
- Opening and exploring data files (CSV, Excel, JSON)
- Asking questions about your data
- Cleaning and transforming data
- Creating charts and summaries
- Combining data from multiple sources

### 3.1 Exploring data files
- Getting Claude Code to read and summarize a CSV
- Asking questions: "How many rows? What columns? Any missing data?"
- Understanding data without opening Excel

### 3.2 Analyzing and querying data
- "Show me the top 10 customers by revenue"
- Filtering, grouping, and aggregating
- Comparing time periods
- Finding outliers and patterns

### 3.3 Cleaning and transforming data
- Fixing messy data (inconsistent names, missing values, wrong formats)
- Converting between formats (CSV to JSON, Excel to CSV)
- Merging files
- Deduplication

### 3.4 Creating visualizations and reports
- Generating charts from data
- Building summary reports
- Exporting results in useful formats
- Automating regular reports

**Exercise 3:** Given a messy CSV of sales data, use Claude Code to clean it, answer five business questions, and generate a summary chart.

---

### Module 4: Automating Repetitive Tasks

**Purpose:** Show how to use Claude Code to eliminate tedious repetitive work - file processing, text manipulation, bulk operations.

**Target length:** 8-10 pages

**Key points:**
- Identifying tasks worth automating
- Bulk file operations (rename, convert, organize)
- Text processing (find and replace across files, format conversion)
- Building simple scripts you can reuse
- Scheduling and recurring tasks

### 4.1 Spotting automation opportunities
- The "I do this every week" test
- Tasks that follow a pattern
- Tasks with clear inputs and outputs
- When NOT to automate

### 4.2 Bulk file operations
- Renaming hundreds of files at once
- Converting file formats in batch
- Organizing files by date, type, or content
- Image resizing and processing

### 4.3 Text and document processing
- Find and replace across many files
- Extracting information from documents
- Converting formats (Markdown to HTML, etc.)
- Mail merge and template filling

### 4.4 Reusable scripts
- Saving a useful command for later
- Claude Code can create scripts you run again
- Simple automation: "every time I get a new file in this folder..."
- Knowing when a script vs. a one-off command is better

**Exercise 4:** Automate a realistic weekly task - take a folder of 50 customer feedback text files and generate a categorized summary report.

---

### Module 5: Building Simple Tools

**Purpose:** Graduate from one-off tasks to building small, useful tools - simple web pages, dashboards, calculators, and internal utilities.

**Target length:** 8-10 pages

**Key points:**
- You can build things without being a developer
- Simple HTML pages and dashboards
- Internal calculators and tools
- Prototypes to show your team
- When to hand off to a real developer

### 5.1 The "good enough" tool
- Not everything needs to be production software
- Internal tools vs. customer-facing products
- The prototype mindset
- What Claude Code can build for you

### 5.2 Simple web pages and dashboards
- A single-page dashboard from your data
- Internal status pages
- Documentation sites
- Landing page prototypes

### 5.3 Calculators and utilities
- ROI calculators
- Pricing tools
- Conversion utilities
- Form-based data collection

### 5.4 Knowing when to hand off
- Signs your tool has outgrown DIY
- How to brief a developer on what you built
- Using your prototype to communicate requirements
- The spec-writing superpower

**Exercise 5:** Build a simple internal dashboard that reads from a CSV and displays key metrics in a web page you can open in your browser.

---

## Part 3: Going Further

### Module 6: Claude Code for Your Role

**Purpose:** Role-specific applications and workflows for common non-developer roles.

**Target length:** 8-10 pages

**Key points:**
- Product management workflows
- Design and content workflows
- Analytics and research workflows
- Operations and project management workflows
- Marketing workflows

### 6.1 Product managers
- Writing and refining specs with Claude Code
- Analyzing user feedback and feature requests
- Competitive analysis from data
- Sprint planning assistance

### 6.2 Designers and content creators
- Generating placeholder content
- Batch processing design assets
- Creating style guides from existing content
- Content auditing and consistency checking

### 6.3 Analysts and researchers
- Data pipeline creation
- Research synthesis
- Survey data processing
- Report generation and formatting

### 6.4 Operations and marketing
- Process documentation
- Campaign data analysis
- Workflow automation
- Template and asset management

**Exercise 6:** Complete a role-specific scenario (choose your role) using Claude Code to accomplish a realistic task from that domain.

---

### Module 7: Working Safely and Effectively

**Purpose:** Cover important safety, privacy, and best practices for non-developer use of Claude Code.

**Target length:** 8-10 pages

**Key points:**
- What data is safe to use with Claude Code
- Understanding what gets sent to Anthropic
- File and project safety
- Common mistakes and how to avoid them
- Getting help when stuck

### 7.1 Data safety and privacy
- What Claude Code sends to Anthropic's servers
- Data you should NOT use with Claude Code
- Company policies and compliance
- When to check with IT/security

### 7.2 File safety
- Claude Code can delete and modify files
- Permission settings and guardrails
- Backing up before big operations
- The undo question: what can and can't be reversed

### 7.3 Common mistakes
- Being too vague in instructions
- Not reviewing output before using it
- Trusting numbers without verification
- Trying to do too much in one conversation

### 7.4 Getting unstuck
- When Claude Code gives an error
- When the result isn't what you wanted
- Finding help: documentation, community, colleagues
- When to ask a developer for help

**Exercise 7:** Audit a project folder for sensitive data, set up appropriate permissions, and practice recovering from a simulated mistake.

---

### Module 8: Your Claude Code Workflow

**Purpose:** Synthesize everything into a personal workflow. Build confidence for independent use going forward.

**Target length:** 8-10 pages

**Key points:**
- Building your personal toolkit
- Creating a CLAUDE.md for your projects
- Developing judgment about what to use Claude Code for
- Staying current as the tool evolves
- From learner to practitioner

### 8.1 Your personal toolkit
- The tasks you'll use Claude Code for regularly
- Templates and saved prompts
- Project setup for recurring work
- Building a personal library of scripts

### 8.2 Setting up projects for success
- Creating a CLAUDE.md file (non-developer version)
- Organizing folders for Claude Code
- Documentation that helps Claude Code help you
- Sharing setups with colleagues

### 8.3 Building judgment
- What Claude Code does well vs. poorly
- When the terminal tool is better than the chat tool
- When to do it yourself vs. ask Claude Code
- When to ask a developer instead

### 8.4 Growing your skills
- Following Claude Code updates
- Learning from the community
- Gradually taking on more complex tasks
- The path from here

**Exercise 8:** Set up a real project from your own work, create a CLAUDE.md, and complete a genuine task using the workflow from this course.

---

## Dependencies

| Module | Depends On | Reason |
|--------|------------|--------|
| Module 2 | Module 1 | Requires installation complete |
| Module 3 | Module 2 | Requires conversation skills |
| Module 4 | Module 2 | Requires conversation skills |
| Module 5 | Module 3-4 | Builds on data and automation |
| Module 6 | Module 3-5 | Applies all skills to roles |
| Module 7 | Module 1-4 | Safety overlay on core skills |
| Module 8 | All modules | Synthesis |

## Writing Order

1. Module 1 - Foundation and installation
2. Module 2 - Communication mental model
3. Module 3 - Data (highest value)
4. Module 4 - Automation
5. Module 5 - Building tools
6. Module 6 - Role-specific
7. Module 7 - Safety and practices
8. Module 8 - Synthesis and workflow
