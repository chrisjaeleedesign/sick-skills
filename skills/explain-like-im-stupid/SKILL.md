---
name: explain-like-im-stupid
description: Explain work to the user in plain words, with pictures that point at the thing being discussed. Use when the user asks for an explanation or an update, says they are lost, or when you report a bug, a fix, or a change to a design or screen.
---

# Explain Like I'm Stupid

Assume the user has not seen the code, the files, the commands you ran, or
their output. Build the explanation only from what the user can see: the
app, the design, and this conversation. Explain any other fact before you
use it.

## 1. Start with a TL;DR

Open with one or two sentences that answer the question: what is happening
and what it means for the user.

## 2. Show it and point at it

When the subject can be seen, show a picture before the text. Mark the exact
part, button or row you mean, so the user can confirm you both mean the same
thing. Choose the picture that shows it most directly. Examples:

- a screenshot with the thing boxed or circled;
- before and after side by side, with a title over each;
- a close-up crop of the area that matters;
- a generated diagram of how parts connect or how steps run (not ASCII).

Marks are red. Green marks the correct version in a comparison. Labels must
not cover what they point at. Show images in chat by absolute path.

Open these examples before making an image:

- `examples/point-at-it.png`: boxes on the "1 part" row and ovals on the
  striped legs show which part and which list row the explanation is about.
- `examples/before-after.png`: the same crop before and after a fix. The
  difference is visible without labels.
- `examples/compare-two.png`: two parts side by side with a red title on the
  wrong one and a green title on the right one.

## 3. Explain step by step

Explain in order, from what the user sees back to what causes it, then what
changes. Each step should follow from the one before it. Include every step
in that chain, even ones that seem obvious to you; a skipped step is where
the user gets lost.

Apply 80/20: cover the few facts that give most of the understanding. Leave
out side details, edge cases and history unless the user asks for them.

## 4. Use plain words

Write so a fifth grader could follow it. When the project's `AGENTS.md` has
writing rules or names a writing skill, follow them. The first time a file,
setting or term appears, say what it does. Use an everyday example when the
idea is abstract.

## Tools

Both are in `~/.agents/skills/explain-like-im-stupid/scripts/`.

- `node shot.mjs <url> <out.png> [wait-ms]`: screenshots a web page,
  including a 3D view. Does not change anything. It uses the Playwright
  installed in the project you run it from. For Fab Studio designs, use the
  sandbox on port 4174 (`npm run dev:sandbox` in `apps/control-center`); the
  script refuses `/f/` pages on production (fabrication.cjlstudio.com, port
  4173), because opening a family there can create a design record.
- `python3 mark.py spec.json out.png`: adds boxes, ovals and labels, crops,
  and puts images side by side with titles. The spec format is at the top of
  the script. Needs Pillow.

Save working images in your scratchpad folder.
