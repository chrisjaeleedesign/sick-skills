---
name: debug
description: Diagnose a specific software failure by reproducing it, tracing the relevant path, and testing competing explanations. Use only when explicitly invoked; it does not change production code unless the user also requests implementation.
---

# Debug

Diagnose the reported failure. Keep the investigation bounded to the affected behavior.

1. Record the reported behavior without adding unobserved reproduction steps.
2. Reproduce it with the smallest credible case and capture exact evidence.
3. Trace the relevant execution and data path, including shared callers when they could explain the failure.
4. Form competing explanations and test them against the evidence.
5. Report the best-supported cause, affected code, remaining uncertainty, and fix boundary.

Do not modify production code unless the user explicitly asks for the fix or also invokes `work`. Update an existing issue when provided; create one only when the user asks for a durable repository record.

Separate observed facts, assumptions, proposed behavior, and unknowns. Do not turn a local failure into a repository audit.
