# Prototype workflow

## Create

1. Resolve the active project and start the Studio server if needed.
2. Create a short family slug and `studio/app/prototypes/<slug>/v1/page.tsx`.
3. Build a self-contained, visually complete React prototype. This is exploratory code; prioritize a coherent experience over production architecture.
4. Run `cd .agents/design/studio && bun build.ts <slug> 1` and fix build failures.
5. Add the family and set it current through `POST /api/manifest?project=<project>`.
6. Capture a screenshot when browser capture is available.
7. Add an `iteration` feed item tied to the family and version.

## Iterate

1. Resolve the exact source family and version. Read its source and current manifest entry.
2. Read unresolved Codex and Agentation feedback for that version. Follow [feed.md](feed.md) for capture and linkage.
3. Create `v<N+1>` without modifying the source version. Make a meaningful response to the requested direction.
4. Compile the new version and update the project-scoped manifest.
5. Add an `iteration` feed item whose metadata identifies the source and destination versions and the feedback addressed, rejected, or still open.
6. Capture the new screenshot and report links to both versions.

## Prototype constraints

- Default-export one React component; use local subcomponents when useful.
- Use the Studio's installed React, icons, motion, and utility CSS. Do not add dependencies for one prototype.
- Make important interaction states visible and usable at the target viewport.
- Do not implement production services, authentication, persistence, or backend behavior inside a visual prototype.
