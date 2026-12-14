#!/usr/bin/env bash
# sync.sh — Bring this machine's skills up to date with GitHub.
#
# Pulls main, relinks skills (install.sh) and installs the plugins (CJL, Write)
# for Claude Code and Codex. Run by a timer; safe to run by hand. On a new
# machine, clone this repo and run it once with --force.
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

# The plugins (CJL, Write), for each tool this machine has. Both commands are
# safe to repeat. Claude Code reads a plugin straight from this folder once it
# is installed; Codex keeps its own copy, so it is added again each time.
PLUGINS=(cjl write)
if command -v claude >/dev/null; then
    claude plugin marketplace list 2>/dev/null | grep -q "$REPO_DIR" \
        || claude plugin marketplace add "$REPO_DIR" >/dev/null
    for plugin in "${PLUGINS[@]}"; do
        claude plugin install "$plugin@personal" >/dev/null
    done
fi
if command -v codex >/dev/null; then
    codex plugin marketplace list 2>/dev/null | grep -q "$REPO_DIR" \
        || codex plugin marketplace add "$REPO_DIR" >/dev/null
    for plugin in "${PLUGINS[@]}"; do
        codex plugin add "$plugin@personal" >/dev/null
    done
fi
echo "sync: skills relinked, plugins installed (${PLUGINS[*]})"
