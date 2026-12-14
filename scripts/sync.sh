#!/usr/bin/env bash
# sync.sh — Bring this machine's skills up to date with GitHub.
#
# Pulls main, relinks skills (install.sh) and refreshes Codex's copy of the
# CJL and Write plugins. Claude Code reads CJL straight from plugins/cjl, so it needs
# nothing. Run by a timer on each machine; safe to run by hand.
#
# Usage: bash scripts/sync.sh [--force]   # --force relinks even with no new commits
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_DIR"
export PATH="$HOME/.local/bin:/opt/homebrew/bin:/usr/local/bin:/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin:$PATH"

branch="$(git symbolic-ref --short HEAD)"
if [ "$branch" != main ]; then
    echo "sync: on branch $branch, not main; not pulling"
    exit 0
fi

before="$(git rev-parse HEAD)"
git pull --ff-only --quiet origin main
after="$(git rev-parse HEAD)"

if [ "$before" = "$after" ] && [ "${1:-}" != --force ]; then
    exit 0
fi
echo "sync: $(git log --oneline -1)"

bash install.sh >/dev/null
if command -v codex >/dev/null; then
    codex plugin add cjl@personal >/dev/null
    codex plugin add write@personal >/dev/null
fi
echo "sync: skills relinked, Codex CJL refreshed"
