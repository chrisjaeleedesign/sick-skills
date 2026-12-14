# sick-skills

Global agent skills. Each skill is a self-contained directory under `skills/`,
or one namespace level below it, that gets symlinked into agent skill
directories for global availability.

## Plugins

- **CJL** — Groups Work, Setup, and Handoff into one personal agent workflow. Source: `plugins/cjl/`.
- **Write** — Writing styles. `write:plain` is the default for anything a person reads; `write:teaching` (was `explain-like-im-stupid`), `write:copy` and `write:friendly` are added when they fit. Source: `plugins/write/`. `plain` grew out of `matter-of-fact-writing`, which stays installed.

Skills represent exceptional behavior or specialized access, not every useful
behavior an agent already knows. Ordinary requests should use no special skill.

## Skills

- **ask** — External text-model perspectives with personas, flows, attachments, and JSONL conversation history.
- **creator-content-scrape-store** — Operates the local X and Instagram ingestion store.
- **design-studio** — Prototype, feedback, iteration, and implementation-handoff workflow.
- **design-studio-setup** — Installs, updates, repairs, and synchronizes Design Studio workspaces.
- **flow-chart** — Readable top-to-bottom D2 diagrams with the ELK layout engine; only when invoked as `$flow-chart`. Moved from personal-furniture.
- **icm-architect** — Designs or restructures a folder or repository so its layout tells an agent where to go and what to read (Interpretable Context Methodology). Third-party, MIT; see its `ATTRIBUTION.md`.
- **jev-compact** — Compact Codex and Claude Code transcripts with Jev classification and Luna summaries; an optional prompt controls what to retain.
- **market-research** — Creates local, cited research artifacts for market decisions.
- **matter-of-fact-writing** — Explicit factual, neutral, low-rhetoric writing mode.
- **openrouter-image** — OpenRouter image generation and editing through the shared model runtime.
- **wiggum** — Autonomous development loop. Scaffolds phased implementation plans, runs workers, and commits per phase.
- **write-like-chris** — Writes reflective material in Chris's established voice.
- **mattpocock/design-an-interface** — Interface-design interview and planning workflow.
- **mattpocock/zoom-out** — Explains an unfamiliar code area from one abstraction layer higher.

## Attribution

Imported third-party or workspace-local skills should include an `ATTRIBUTION.md` file in the skill directory or namespace directory.

The retained skills under `skills/mattpocock/` are derived from Matt Pocock's
MIT-licensed [mattpocock/skills](https://github.com/mattpocock/skills)
repository.

## Install

```bash
bash install.sh
```

This symlinks each skill in `skills/<name>/` and `skills/<namespace>/<name>/` to configured global skill directories. Installed skill names remain flat. Safe to re-run; already-linked skills are skipped.

## Keeping machines in sync

GitHub `main` is the one source. Commit and push skill changes; each machine
pulls them on its own.

`scripts/sync.sh` pulls `main` (fast-forward only, and only when the clone is
on `main`), reruns `install.sh`, and installs the CJL and Write plugins for
Claude Code and Codex. Claude Code reads a plugin straight from `plugins/`;
Codex keeps its own copy, which the script refreshes. When you change a plugin
skill, bump the timestamp in its `.codex-plugin/plugin.json` so Codex takes
the new copy.

To set up a new machine: clone this repository, then run
`bash scripts/sync.sh --force`. That gives it every skill and both plugins,
the same way as the others.

A systemd timer on the shop computer runs it every 15 minutes, first on the
shop, then on the Mac over SSH
(`~/.config/systemd/user/sick-skills-sync.{service,timer}`; logs in
`journalctl --user -u sick-skills-sync`). The Mac has no timer of its own:
macOS does not let background jobs read `/Volumes/main`, but SSH sessions can.
When the shop is off, the Mac keeps its last copy.

A machine needs `~/.agents/` to exist, because skill docs call scripts through
`~/.agents/skills/`. On the Mac, `~/.claude` already points there.

## Adding a new skill

1. Create `skills/<name>/SKILL.md` or `skills/<namespace>/<name>/SKILL.md` with intent routing and instructions
2. Run `bash install.sh` to symlink it globally

## Archive

`archive/ralph/` contains experiment-mode files from the original ralph-loop-template. These have logic (experiment phases, auto-generated next steps) that wiggum may incorporate later.

`archive/retired-skills/` preserves previously unversioned skill sources removed
from active installation.
