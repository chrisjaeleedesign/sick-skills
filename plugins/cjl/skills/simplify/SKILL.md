---
name: simplify
description: Reduce an existing software implementation after it works while preserving accepted behavior. Use only when explicitly invoked, including after work when code has become verbose or handles unnecessary cases.
---

# Simplify

Reduce the named implementation without changing its accepted behavior.

1. Identify the behavior and verification that must remain true.
2. Remove code, branches, states, configuration, fallbacks, abstractions, comments, and tests that do not implement or protect that behavior.
3. Replace repeated special cases with one clear rule only when they share the same contract.
4. Remove unnecessary transformations and layers between callers and the code that owns the behavior.
5. Run the relevant checks. If a deletion breaks required behavior, restore only what that behavior needs.

Do not reduce product scope or acceptance criteria. Do not change public interfaces, persisted data, dependencies, security or privacy behavior, deployment, or system boundaries without an explicit decision. Preserve necessary validation, cleanup, accessibility, and security behavior.

Do not use line count or a deletion percentage as the result. Shorter code is worse when it obscures control flow, state, ownership, or failure behavior.
