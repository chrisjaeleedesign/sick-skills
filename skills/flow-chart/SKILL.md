---
name: flow-chart
description: Create or revise readable D2 diagrams using the ELK layout engine. Use only when Chris explicitly invokes $flow-chart; never invoke this skill automatically.
---

# Flow Chart

Create D2 diagrams that read naturally from start to finish. A reader should not need to follow the main process downward and then search upward to continue it.

## Invocation boundary

- Use this skill only when Chris explicitly invokes `$flow-chart`.
- Do not treat an ordinary request for a diagram, workflow, or D2 edit as an invocation.

## Structure the flow before styling it

1. Identify the start, finish, main path, optional branches, repeated work, and parallel work.
2. Choose one primary reading direction. Use `direction: down` for process maps unless Chris requests another direction.
3. Define and connect the main path in chronological reading order before adding branches.
4. Give each major phase a container. Keep the phase containers and their internal flows in the same primary direction.
5. Connect one phase's actual exit to the next phase's actual entry. Do not route a phase transition into the middle of another phase.

## Keep the reading order monotonic

- Keep the normal path visually straight and continuous.
- Put optional, exceptional, maintenance, and failure paths beside the normal path. Rejoin them at the next chronological step.
- Write decisions as questions. Keep the common answer on the main path and label every branch.
- Avoid long edges, unrelated edge crossings, and edges that pass through other phases.
- Do not use a backward edge in an overview when it causes ELK to place a later decision above the step that starts the loop.
- For repeated work in an overview, use a clearly labeled collapsed step such as `Repeat the cutting flow from sheet loading until the final sheet is complete`.
- If the exact loop topology matters, move it into a focused detail diagram. Use a backward edge only when the rendered loop stays local and the reader never has to search upward for the next step.
- Show parallel work as aligned lanes or parallel containers. Rejoin the lanes at the real synchronization point.

Graph topology controls ELK more reliably than cosmetic positioning. If the render reads out of order, simplify or split the graph instead of adding more crossing edges.

## Keep the diagram legible

- Use short verb-first node labels. Put qualifications on a second line when needed.
- Use consistent shapes and colors for normal steps, optional steps, decisions, unresolved items, and terminal states.
- Use color as a secondary cue; labels and shapes must carry the meaning.
- Prefer one readable overview plus focused detail diagrams over one dense diagram.
- Keep generated renders subordinate to the `.d2` source. Follow the repository's existing convention for whether renders are tracked.

## Render and inspect

Format and render with the installed D2 CLI:

```sh
d2 fmt path/to/diagram.d2
d2 --layout=elk path/to/diagram.d2 path/to/render.svg
```

Render a PNG when visual inspection is easier in that format. Compilation is not layout validation.

Inspect the rendered diagram and revise it until all of these are true:

- The first operational step is at the top.
- The main path moves consistently in the selected direction.
- No main-path continuation requires looking backward.
- Branch labels sit near the correct edges.
- Optional branches visibly return to the correct chronological point.
- Repetition is obvious without distorting the overview.
- Phase boundaries, entry points, and exit points are unambiguous.
- Text remains readable at a practical viewing size.
- The final state appears after the work that produces it.

Run `git diff --check` after editing repository files. Report any diagram semantics that were collapsed or split to preserve readability.
