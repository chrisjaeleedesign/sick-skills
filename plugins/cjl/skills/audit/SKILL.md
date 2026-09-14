---
name: audit
description: Review a named software repository, subsystem, or diff for concrete maintainability problems without changing code. Use only when explicitly invoked; ordinary implementation should not trigger it.
---

# Audit

Review the entire software surface named by the user. Apply the criteria in [the Setup baseline](../setup/assets/default-AGENTS.md). Do not edit code.

First map the named scope: entry points, responsibilities and owners, callers and dependencies, shared contracts and data, state and persistence, external boundaries, and the main execution paths between them. Use the map to establish coverage and expose conflicting ownership or parallel implementations.

Find all supported instances of duplicate owners, mixed responsibilities, parallel contracts for one concept, indirection without a useful boundary, ineffective error handling, low-value tests, redundant comments, and dead paths. Do not stop after representative examples. State what was inspected and any coverage limitations.

Report only findings with evidence. For each finding state:

`location — evidence and observed condition — practical consequence — proposed correction`

Include a compact system map before the findings. Rank findings by defect risk, divergence risk, maintenance cost, and frequency of impact. Do not rank by lines removed or treat all repeated code as incorrect.

Mark `decision-required` when correction would change product behavior, a public interface, persisted data, dependencies, security or privacy behavior, deployment, or a system boundary. Create issues or apply fixes only when the user asks; use `work` when implementation is requested.
