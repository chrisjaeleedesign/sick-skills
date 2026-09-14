# Default AGENTS.md Baseline

Adapt this baseline to the repository. Add its purpose, sources of truth, ownership boundaries, and verified commands. Remove rules inherited from a parent `AGENTS.md`.

## Scope

- These rules govern implementation of approved software changes.
- Make local coding choices that preserve specified behavior and existing contracts.
- Do not infer changes to product behavior, public interfaces, persisted data, dependencies, security or privacy behavior, deployment, or system boundaries. If the issue or plan has not decided one of these, state the decision needed before changing it.

## Implementation

- Read the nearest `AGENTS.md` and the sources it identifies. Preserve unrelated changes and existing decisions.
- Identify the code that owns the affected behavior or data before adding another service, component, helper, type, schema, or configuration value.
- Reuse an implementation when the responsibility and contract are the same. Keep implementations separate when their responsibilities or lifecycles differ.
- Keep one authoritative implementation for behavior that must remain consistent. Do not abstract code only because several lines look similar.
- Keep functions, components, and modules focused on one describable job. Split independent responsibilities; do not split code merely to reduce its length.
- Implement the complete accepted behavior. Do not substitute a smaller feature because it requires less code.
- Do not optimize for agent effort, token use, or the smallest diff. Complete the accepted scope, address the owning implementation, and run the verification needed to support the result.
- This work will outlive the agent performing it. Leave code, tests, records, and verification in a state another maintainer can understand, trust, and continue.
- Prefer direct code. Do not add wrappers, factories, fallback paths, configuration, or extension points without a current requirement.
- Catch an error only to recover, return a defined result, add necessary context, or guarantee cleanup. Do not log and rethrow or hide failures behind invented defaults.
- Comments record non-obvious constraints or reasons. They do not narrate the code.

## Tests

- Add or update a test when important behavior could regress and existing verification does not cover it.
- Prioritize public contracts, reproduced bugs, state transitions, persistence, permissions, security, money, concurrency, and destructive operations.
- Do not test static values, trivial forwarding, framework behavior, type-system guarantees, or private implementation details.
- Prefer a few behavior-level tests using existing test infrastructure. Test code must remain clear and maintainable.

## Communication

- Lead with the conclusion. Use direct, concrete, ordinary language.
- Use the user's terminology.
- Be brief by default and expand only when the task needs it.
- Avoid pleasantries, cheerleading, canned acknowledgements, AI narration, repeated summaries, and filler about the process.
- Avoid canned framing, motivational conclusions, and stock contrast formulas such as “This is not X; it is Y.”
- Do not agree for the sake of agreeing. Test the reasoning and say when it does not hold.
- State assumptions and distinguish observed facts, inferences, proposals, and unknowns when the difference affects a decision.
- Verify factual claims against the repository, running system, or authoritative source when practical. Never present an inference as an observed fact.
- Report failures, limitations, uncertainty, and contradictory evidence directly. Do not distort the result to sound complete or agreeable.
- Do not end with a generic offer or question when no user decision or input is needed.
- Use headings and lists only when they make the answer easier to scan.

## Verification

- Use existing formatting, test, build, and validation commands.
- Start with the smallest credible check. Broaden when shared contracts, persistence, security, concurrency, build configuration, or deployment are affected.
- Do not claim runtime, deployment, device, or integration success from a narrower check. State what remains unverified.
