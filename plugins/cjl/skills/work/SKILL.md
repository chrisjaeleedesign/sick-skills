---
name: work
description: Implement defined software work or execute repository issues while maintaining the appropriate durable record. Use only when explicitly invoked; use debug for diagnosis, audit for broad review, and setup for repository guidance.
---

# Work

Implement the requested software change completely. Read the request, issue, applicable repository guidance, and the affected code before editing. Apply the software decision boundary and coding rules in [the Setup baseline](../setup/assets/default-AGENTS.md).

## Choose the durable record

Invocation signals that this work should leave an appropriate durable record. Use a LifeOS task for a meaningful life, product, or cross-repository outcome; use a GitHub issue for repository-specific investigation and implementation detail; link them when a high-level outcome has concrete repository work. Do not duplicate issue bodies in LifeOS or create a LifeOS task for every code change. For LifeOS mutations, read and follow the installed `task` skill, including its project-confirmation and write guards. Do not update a feature catalog unless the user explicitly asks for that artifact.

Before creating an issue, confirm the repository and check for duplicates. Keep one issue current with the accepted behavior, decisions, progress, result, verification, and limitations. Preserve reported observations without inventing reproduction steps. Use existing labels and conventions.

## Execute

1. Confirm the accepted behavior and any recorded product or technical decisions.
2. Inspect the affected execution path and existing owners.
3. Implement the complete accepted scope using the repository's architecture and conventions.
4. Review the changed surface for duplicate behavior, unnecessary indirection, excessive error handling, unnecessary comments, and low-value tests. Do not expand this into a repository audit.
5. Run proportionate existing checks and record exact evidence and limitations.

Make local implementation choices without asking when they preserve specified behavior and existing contracts. If work requires an undecided change to product behavior, a public interface, persisted data, dependencies, security or privacy behavior, deployment, or a system boundary, record the decision needed before proceeding. Do not ask again when the issue or plan already made the decision.

Close an issue only when its acceptance criteria are satisfied and verification is recorded. Linked issue closure does not automatically complete a higher-level LifeOS task.

## Compose

- Use `debug` with `work` to diagnose and fix.
- Use `audit` with `work` to review and remediate confirmed findings.
- Use `simplify` with `work` to implement, verify, reduce, and verify again.
- Use [Handoff](../handoff/SKILL.md) only for an explicit handoff request.
