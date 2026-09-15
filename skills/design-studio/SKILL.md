---
name: design-studio
description: Create and iterate interactive UI prototypes, collect prototype-specific feedback through Codex or Agentation, compare directions, and hand a selected design into implementation. Use for UI prototyping, visual exploration, prototype feedback, design references, or implementation handoff from an approved prototype.
---

# Design Studio

Use the Studio for the primary loop: **prototype → feedback → iteration → selection → handoff**. Keep the current prototype central. The feed records useful context; it does not replace the manifest as current state.

## Resolve context

- An installed workspace has `.agents/design/studio/server.ts` and project manifests under `.agents/design/projects/`.
- If it is missing or needs maintenance, read and use the separate `design-studio-setup` skill.
- Resolve the project, family, and version from the user's link or annotation, then the current project manifest. Do not attach feedback to a guessed prototype.
- Keep Agentation mounted and enabled by default. Use pending Agentation annotations when its tools are available; feedback supplied through Codex is equally valid.

## Route the request

- **Create, iterate, or compare:** read [references/prototype.md](references/prototype.md).
- **Feedback, annotation, reference, or decision:** read [references/feed.md](references/feed.md).
- **Select, promote, hand off, or build an approved design:** read [references/handoff.md](references/handoff.md).
- **Run, inspect status, archive, browse the Bank, or use the feature map:** read [references/operations.md](references/operations.md).

Combine references when the request spans actions. An iteration with annotations uses both prototype and feed guidance. A selected design uses prototype context and handoff guidance.

## Invariants

- Prototypes are self-contained React default exports at `studio/app/prototypes/<family>/v<N>/page.tsx` and compile to static bundles.
- Every manifest read and write is scoped with `?project=<project>`; never write the legacy root `manifest.json`.
- Preserve the source version when iterating. Create a new version and link it to the source.
- Capture concrete prototype feedback, explicit references, accepted decisions, and iteration results. Do not create feed items for status checks, browsing, or generic conversation.
- Record one feed item per distinct idea and retain the original feedback. Later items may mark it addressed, rejected, or superseded.
- Report every created or changed prototype with a clickable URL.
