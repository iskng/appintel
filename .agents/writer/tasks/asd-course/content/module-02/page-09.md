---
title: "Configuring Codex"
module: 2
page: 9
section: "2.3"
topic: "config.toml; sandbox modes; approval policies; AGENTS.md discovery; enterprise requirements"
---

## Codex configuration fundamentals

Where Claude Code uses JSON settings files, Codex configures through TOML a format designed for human readability with explicit typing.
The primary configuration file lives at `~/.codex/config.toml`, controlling model selection, security posture, and operational behavior across all projects.

Codex's security model separates into two distinct layers: **sandbox modes** that define technical capabilities, and **approval policies** that control human oversight.
Understanding this separation is essential sandbox mode determines what Codex *can* do, while approval policy determines when it *must ask*.

### Configuration file structure

The config.toml file organizes settings into logical sections:

```toml
# Model Configuration
model = "gpt-5.2-codex"
model_reasoning_effort = "medium"

# Security Configuration
approval_policy = "on-request"
sandbox_mode = "workspace-write"

# Project Documentation
project_doc_max_bytes = 32768

# Feature Flags
[features]
shell_tool = true
undo = true
web_search_request = false

# Sandbox Settings
[sandbox_workspace_write]
network_access = false
```

Project-level configuration uses `.codex/config.toml` at the project root, enabling teams to share security policies and feature configurations.
Codex detects project root by locating a `.git` directory, though this can be customized via `project_root_markers`.

### Sandbox modes

Codex implements three sandbox modes, each providing different levels of filesystem and system access.

**Read-only mode** is the most restrictive.
Codex can read files and answer questions but cannot modify anything or run commands without explicit approval.
This mode applies by default when opening non-version-controlled directories.

```bash
codex --sandbox read-only
```

**Workspace-write mode** permits modifications within the active workspace.
Codex can edit files, run commands, and create new files but only within the current directory and standard temporary locations.
This is the default for version-controlled projects.

```bash
codex --sandbox workspace-write
```

Three critical restrictions apply even in workspace-write mode:

1. `.git/` remains read-only Codex cannot commit, modify history, or alter repository state without escalation
2. `.codex/` remains read-only configuration cannot be modified by the agent itself
3. Network access is disabled by default

The `.git/` restriction is intentional security design.
Git operations like `git commit` require user approval, maintaining clear audit trails and preventing unauthorized version control operations.

**Danger-full-access mode** removes all sandbox restrictions.
The agent gains full filesystem access, network capabilities, and unrestricted command execution.

```bash
codex --sandbox danger-full-access
# Or the memorable alias:
codex --yolo
```

This mode should only run in already-isolated environments dedicated VMs, containers, or CI runners with no sensitive data.
The `--yolo` alias explicitly signals its risky nature.

### Approval policies

Independent of sandbox mode, approval policies control when Codex pauses for human confirmation.

**Untrusted** is the most conservative policy.
Only known-safe read-only commands run automatically; everything else requires approval.
Pair this with read-only sandbox mode for maximum oversight when exploring unfamiliar codebases.

**On-failure** runs operations in the sandbox automatically but escalates when commands fail.
This supports semi-automated workflows where most operations succeed, and human intervention only matters for exceptional cases.

**On-request** lets Codex decide when to ask.
The agent runs most operations automatically within the sandbox but prompts for permission to edit files outside the workspace, access the network, or execute potentially dangerous operations.
This is the balanced default for typical development.

**Never** skips all approval prompts.
The agent runs completely unattended, though sandbox restrictions still apply unless using danger-full-access mode.
Reserve this for fully automated pipelines in isolated environments.

The `--full-auto` flag provides a convenient shortcut combining on-request approval with workspace-write sandbox appropriate for most development workflows:

```bash
codex --full-auto
```

### AGENTS.md discovery

Codex discovers and processes AGENTS.md files through a three-level hierarchy, building context from global settings down to the current directory.

**Global scope** checks `~/.codex/` first:

1. `AGENTS.override.md` (if present)
2. `AGENTS.md` (fallback)

Only one file applies at the global level.

**Project scope** walks from the Git root down to the current working directory.
At each level, Codex checks for AGENTS.md variants in order:

1. `AGENTS.override.md`
2. `AGENTS.md`
3. Fallback filenames like `TEAM_GUIDE.md` or `.agents.md`

Files concatenate with blank lines separating them, with closer directories taking precedence their instructions appear later in the combined context.

This discovery pattern supports monorepo architectures naturally.
A root-level AGENTS.md can specify organization-wide conventions, while subdirectory files provide module-specific guidance.
The frontend directory might specify React patterns while the backend directory emphasizes API design conventions.

**Size limits** prevent context bloat.
The `project_doc_max_bytes` setting caps combined AGENTS.md content at 32 KiB by default.
When the limit is reached, earlier files in the chain get truncated.

Verify discovered instructions with:

```bash
codex --ask-for-approval never "Summarize your current instructions"
```

### Enterprise requirements

Organizations can enforce configuration constraints that users cannot override through `requirements.toml` files in system locations:

- **UNIX/Linux**: `/etc/codex/requirements.toml`
- **macOS**: MDM preferences under `com.openai.codex`

Requirements restrict available options rather than setting values directly:

```toml
# Prevent "never" approval policy and full sandbox access
allowed_approval_policies = ["untrusted", "on-failure", "on-request"]
allowed_sandbox_modes = ["read-only", "workspace-write"]
```

With these requirements active, users attempting to set `approval_policy = "never"` receive an error, and the `--yolo` flag becomes unavailable.
The UI indicates constrained settings with a lock icon.

Enterprise configuration hierarchy, from highest to lowest priority:

1. macOS MDM preferences
2. System `/etc/codex/managed_config.toml`
3. User `~/.codex/config.toml`
4. Project `.codex/config.toml`
5. CLI flag overrides (when not constrained)

### Configuration profiles

Profiles provide named configuration presets for different workflows:

```toml
[profiles.secure]
approval_policy = "untrusted"
sandbox_mode = "read-only"

[profiles.dev]
approval_policy = "on-request"
sandbox_mode = "workspace-write"

[profiles.ci]
approval_policy = "never"
sandbox_mode = "workspace-write"
```

Switch profiles at launch:

```bash
codex --profile secure
```

Profiles are particularly useful for security-sensitive contexts.
A secure profile for reviewing third-party code, a dev profile for daily work, and a ci profile for automated pipelines each optimized for its purpose.

### Network access configuration

Network access is disabled by default in both CLI and cloud environments.
Enabling it requires explicit configuration:

```toml
[sandbox_workspace_write]
network_access = true
```

Alternatively, enable web search capability specifically:

```toml
[features]
web_search_request = true
```

Or via command line:

```bash
codex --search
```

Network access introduces security considerations: prompt injection from untrusted web content, potential data exfiltration, and exposure to malicious downloads.
When network access is necessary, enterprise deployments can configure domain allowlists restricting which hosts Codex can contact.

### Practical configuration patterns

A development team's project configuration might look like:

```toml
# .codex/config.toml

model = "gpt-5.2-codex"
model_reasoning_effort = "medium"
approval_policy = "on-request"
sandbox_mode = "workspace-write"

project_doc_max_bytes = 32768

[features]
shell_tool = true
undo = true
web_search_request = false

[sandbox_workspace_write]
network_access = false
```

Combined with an AGENTS.md specifying build commands, code conventions, and testing requirements, this configuration provides a secure development environment with appropriate automation.

The fundamental difference from Claude Code's approach: Codex separates the *what* (AGENTS.md instructions) from the *how* (config.toml settings) more explicitly, with sandbox modes providing technical boundaries independent of approval policies.
Both tools ultimately aim for the same goal productive development within appropriate guardrails but arrive through different configuration philosophies.
