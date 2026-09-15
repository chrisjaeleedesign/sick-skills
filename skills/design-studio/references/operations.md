# Studio operations

## Run

- Ensure only one server listens on port 3001.
- Run `cd .agents/design/studio && bun run serve` in the background.
- The server exits after 15 idle minutes by default. `STUDIO_IDLE_MS` overrides this.
- Agentation remains mounted in the gallery and standalone prototypes. If its MCP tools are unavailable, continue with feedback supplied through Codex and report the limitation.

## Status

Read the selected project through `GET /api/manifest?project=<project>` or its canonical file. Report the current family/version, active sections, and pending annotations when available. Do not write a feed item.

## Archive

Set the selected family's `archived` field through the project-scoped manifest API and remove its slug from section `items`. If it was current, select the newest non-archived family or set current to null. Do not delete prototype files.

## Bank and feature map

The feed is the default prototype context. Keep `/bank` available for search, boards, and older entries. Keep `/features` available for explicit feature-mapping requests. Neither is required for ordinary prototype iteration.
