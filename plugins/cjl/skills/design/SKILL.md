---
name: design
description: Chris's practices and standards for designing, building or reviewing software UIs, with a bundled default look (DESIGN.md) for surfaces no project design file covers. A project's design file or guidance overrides either where it differs; ask Chris when the intended UI style is unclear. Also use it when Chris's design feedback should change a design file or this skill.
---

# Design

Chris's practices and standards for any software UI. His default look (colour, type, spacing, layout and components) is in [DESIGN.md](DESIGN.md), bundled with this skill.

## What applies

1. Find and read the project's design file (`DESIGN.md`, `design.md` or a design file in its documented location). Check which surfaces it covers.
2. **Practices and standards:** follow this skill. Where the project's design file or other project guidance sets a different practice or standard, the project wins.
3. **Look:** on a surface the project's design file covers, use the project's file. Where that file is silent, follow its own rule for gaps or ask Chris; do not mix in the default look. On any other surface, use the bundled [DESIGN.md](DESIGN.md). A missing project file alone does not require a question, and an external brand guide does not automatically apply to internal tools.
4. **Unclear which UI or style applies:** ask Chris before choosing. Also ask when conflicting guidance cannot be resolved or a rule gives a poor result. Record his answer as [Learning from feedback](#learning-from-feedback) describes.

## How it should feel

- **Calm.** Nothing competes with the work: the image, the model, the sheet, the table.
- **Obvious.** Every control says what it does in words, looks like what it is, and behaves as it does in other software.
- **Steady.** Controls never move, resize or relabel themselves when used. The layout is the same from one record to the next.
- **Quiet until needed.** Panels and menus appear when asked for, then get out of the way.
- **Familiar.** Use the standard pattern: spreadsheet headers, saved views, side-panel icon, menus at their anchor. Chris rejects invented patterns. When in doubt, copy the convention.

## Standards

1. **Every element earns its place.** No filler text, duplicate controls, "More" drawers, labels nobody reads, or footers that repeat the header. If the user would not miss it, remove it.
2. **No instructional text.** Interface text is labels, button names, values, and a specific error shown only when something is wrong. No "Drag to look around", no "Add your details, then save", no status line restating what the screen already shows. Before shipping a screen, list every string it can display and cut any that is not one of these.
3. **The action is the feedback.** A successful command shows itself in the result. A text note is brief, in one fixed place, and only for what the user cannot otherwise see.
4. **Say each thing once.** Don't repeat a heading, value or label in nearby text.
5. **Plain names.** Headings and labels are straightforward nouns (Orders, Sheets, Parts). No clever or comparison labels.
6. **Content first; don't cover it.** Nothing system-initiated sits over the main canvas. Panels open on demand and resize the canvas rather than covering it.
7. **Controls stay put.** Fixed-width slots for anything whose content changes. A toggle is one fixed button that shows its state.
8. **Related things sit together.** A toggle sits on what it controls; a menu opens at its anchor. Group by purpose with space and a short divider, not boxes.
9. **Restraint in emphasis.** Bold and fill only for the few important things: the record's name and the one primary action. Selection is a subtle background, never an edge bar, underline or inverted fill.
10. **Colour is a signal.** Neutral chrome. Red only for errors, blockers and destructive actions; yellow for warnings; green for passed checks and commits. No coloured status chrome beyond that.
11. **Don't constrain the user.** No checklists, forced order or gates beyond what is truly required. Show a missing required item in place when the user tries to proceed.
12. **Slow work is explicit.** Expensive recomputation runs from a button, not on every change. Show what is stale.
13. **Works for long sessions.** Text ≥12 px, targets ≥32 px (≥40 px for touch or non-technical users), nothing hover-only, keyboard accelerators never the only way.
14. **Clear order of importance.** Every screen shows what to look at first, then second, then the rest. If everything has the same weight, change the structure; do not adjust details.
15. **Screens match the model.** A screen that follows a process shows its states with the same names as the state drawings, and its buttons are the arrows between them.

## Words

- Name the thing. "Sheets", not "Your cut sheets".
- Errors say what failed and what is needed: "Sheet 3 has 2 overlapping parts", not "Something went wrong".
- Use "—" for unknown values, never placeholder text.
- Numbers keep their units, right-aligned in tables, with tabular figures.

## Placing a control

Before adding or moving a control, decide where the user would expect to find it:

1. Identify what it acts on, where the user is working when they need it, and which existing actions it belongs with.
2. Compare plausible locations. Prefer a clear relationship to the affected content and nearby related controls. For actions used together, minimize repeated pointer travel.
3. Walk through the common interaction sequence to check the placement. Keep actions easy to discover and understand; a shorter mouse movement alone does not justify an unexpected location. Preserve stable control positions.

## Before delivering a UI

1. Check the project's references and any prior decisions first.
2. Roast it. Look at the whole screen as a stranger and list what is confusing or has the same weight as everything around it. Fix that before the steps below.
3. List every visible string, then cut what fails Standards 1–5.
4. Take screenshots of each state: empty, loading, normal, error, in every colour mode the design has.
5. Check that nothing moves when it is used, and that the main canvas is never covered.
6. Show Chris the screenshots. Don't describe the design in place of showing it.

## Learning from feedback

Chris is standardizing how his tools are designed so that agents need less correction over time. A lesson that stays in the chat is gone for the next agent, so when one will matter again, get it written where that agent will read it.

Consider this when Chris corrects or rejects a design, approves one after a redo, asks how to stop a mistake recurring, or when the work needed something no design file covers.

1. **Is it reusable?** A one-off adjustment stays in the work. A lesson is reusable when Chris states it as a rule, asks for it to be recorded, or makes the same kind of correction a second time. On that second time, say so and propose recording it.
2. **Is it already written?** Search the project's design file and this skill first. If a rule already covers it, the rule was missed or unclear: fix the work, and propose sharpening the rule only if its wording caused the miss.
3. **Where does it belong?** What is specific to this project (its brand, a product's layout, a deliberate exception to a standard) goes in the project's design file. What would hold in any of Chris's projects goes in this skill: a practice or standard in `SKILL.md`, a default look in the bundled `DESIGN.md`. Put it in one place only, because a general rule copied into a project file drifts from the original. Ask when you cannot tell.
4. **Write the principle, not the fixes.** One or two plain sentences, close to Chris's own words, that would have prevented the problem. The specific changes made in the work are an example of the principle, not rules to list: point to the work and leave its sizes and positions out. A proposal that runs past a few lines is listing fixes, so look for the one idea behind them. Narrow rules fit one screen and pile up until nobody reads the file.
5. **Propose, then wait.** Show the exact text and the file it goes in, and leave the file alone until Chris says yes. These files steer every later agent, so a wrong rule costs more than a wrong screen. If the project sets its own procedure for changing its design file, follow that.
6. **Apply it cleanly.** Edit the section it belongs to before adding a new one, and remove or reword what it replaces so the file does not contradict itself. State the rule plainly in the design file, without naming Chris or the date. His wording and the date belong in the project's decision record, if it has one.

A project with no design file gets one only when a project-specific lesson needs a home. It holds what differs from the defaults here, nothing more.
