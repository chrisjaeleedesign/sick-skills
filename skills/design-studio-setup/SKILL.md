---
name: design-studio-setup
description: Install, update, repair, or synchronize the local Design Studio workspace. Use for Design Studio setup and maintenance, not ordinary UI prototyping or feedback.
---

# Design Studio setup

Maintain the workspace without changing prototypes, manifests, feed data, screenshots, or other user-owned design work.

Resolve the installed `design-studio` skill directory first. Its `scaffold/` is the canonical infrastructure source.

## Install

1. Stop if `.agents/design/` already exists.
2. Copy the scaffold while excluding `.sync-backups`, `.DS_Store`, dependencies, and transient build output.
3. In `.agents/design/studio`, run `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 bun install`.
4. Add `.agents/design/` to the repository's ignore file if absent.
5. Do not start the server unless requested.

## Update or repair

1. Back up user-owned data before overwriting infrastructure.
2. Run the installed studio's `scripts/sync-studio.sh pull --apply --scaffold-path <design-studio-skill>/scaffold/studio`.
3. Preserve `projects/`, `journal.db`, references, media, custom prototypes, and compiled custom prototypes.
4. Reinstall dependencies only when the package definition changed.
5. Build the server, gallery, and all prototypes; report any legacy files that still require manual removal.

## Push scaffold improvements

1. Confirm the current repository and scaffold destination.
2. Run a dry sync and show the exact changes.
3. Apply only after the user confirms the push.
4. Validate the source skill and scaffold after applying.

Never replace the full `.agents/design/` directory during update or repair.
