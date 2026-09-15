# Prototype feed

The feed is a chronological view over the existing entries API. The manifest remains the source of current prototype state.

In the gallery, an unfiltered feed shows all project activity. Selecting prototypes filters that feed. Only a feed scoped to exactly one prototype accepts new feedback.

## Capture

Capture feedback when the user annotates a prototype through Codex, leaves an Agentation annotation, explicitly saves a reference, accepts a decision, or requests an iteration.

1. Resolve `project`, `family`, and `version` from the annotation target, page URL, or current manifest—in that order.
2. If those sources conflict or do not identify a prototype, ask before writing.
3. Create one entry per distinct item through `POST /api/entries?project=<project>`.
4. Preserve available target evidence: selector, element description, bounds, screenshot, URL, or Codex file reference.
5. Acknowledge an Agentation annotation only after its entry is saved. Resolve it only after the iteration addresses or rejects it.

Use this entry shape:

```json
{
  "action": "create-entry",
  "entry": {
    "kind": "observation",
    "source_type": "conversation",
    "body": "The navigation label is difficult to scan.",
    "family": "workspace-shell",
    "project": "default",
    "tags": [],
    "source_meta": {
      "feed_type": "feedback",
      "source": "codex",
      "prototype": { "family": "workspace-shell", "version": 3 },
      "target": { "description": "Primary navigation" }
    }
  }
}
```

Supported `feed_type` values are `feedback`, `direction`, `iteration`, `decision`, `reference`, and `handoff`. Store source-specific fields under `source_meta`; do not expand the database schema for optional annotation metadata.

Do not automatically capture status checks, browsing, tentative discussion, or repeated summaries of an item already in the feed.
