---
name: design
description: Chris's standards for any software interface, and the default visual system for internal tools such as operator consoles, dashboards, prototypes and agent tools. Use when designing, building or reviewing a UI. A project's own brand DESIGN.md takes precedence for external-facing work.
---

# Design

These are the rules Chris holds across every interface he uses or builds. They come from his reviews of the White Rabbit reading room (`WR/ohif-wr/DESIGN.md`), the CJL Studio design system (`personal-furniture/docs/design/DESIGN.md`, `WRITING.md`), the original Fabrication Control Center, and the Design Studio gallery.

## Which rules apply

- **Internal tools** (operator consoles, admin, dashboards, prototypes, agent UIs): this skill is the design system, unless the project has its own internal-tool DESIGN.md.
- **External-facing work** (customer apps, websites, documents): the project's brand DESIGN.md sets the look. The standards below still apply.
- If a rule here gives a poor result, or the work needs something not covered, ask Chris. Record his answer in the project's design doc, with his wording and the date.

## How it should feel

- **Calm.** Neutral greys and almost no fill. Nothing competes with the work: the image, the model, the sheet, the table.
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
13. **Works for long sessions.** Text ≥12 px, targets ≥32 px (≥40 px for touch or non-technical users), nothing hover-only, keyboard accelerators never the only way. Light and dark modes.

## Words

- Name the thing. "Sheets", not "Your cut sheets".
- Errors say what failed and what is needed: "Sheet 3 has 2 overlapping parts", not "Something went wrong".
- Use "—" for unknown values, never placeholder text.
- Numbers keep their units, right-aligned in tables, with tabular figures.

## Internal-tool visual system

The common ground of the original Control Center, the Design Studio gallery and the WR reader: neutral greys, one blue accent, a system or Inter typeface, small radii, flat surfaces. Accent values come from the original Control Center. The signal colours are a proposal until Chris approves them.

| Role | Light | Dark |
|---|---|---|
| Page (behind tables and canvases) | `#f5f5f7` | `#141414` |
| Surface (bars, panels, menus) | `#ffffff` | `#1c1c1e` |
| Hover | `#f0f0f2` | `#262626` |
| Selected | `#e4e4e7` | `#383838` |
| Line | `#e2e2e7` | `#333333` |
| Text | `#1d1d1f` | `#d1d1d6` (never pure white) |
| Text muted | `#6e6e73` | `#a1a1a6` |
| Text faint | `#8e8e93` | `#8a8a8a` |
| Accent (primary action, focus, links) | `#0071e3` | `#0a84ff` |
| Error / warning / pass | `#d70015` / `#b25000` / `#1d7a3e` | `#ff6961` / `#ffb340` / `#34c759` |

- **Type:** the system stack (`-apple-system, BlinkMacSystemFont, "Inter", system-ui, sans-serif`). Scale: 13 default · 12 secondary · 11 captions · 15 panel titles · 17 page title. Weight 600 for titles and the primary action; 400 for everything else. `font-variant-numeric: tabular-nums` for numbers, IDs and dates.
- **Space:** 4 px base; 4, 8, 12, 16 inside panels; 24 between regions.
- **Radius:** 6 px controls, 8 px panels and menus, 12 px dialogs.
- **Depth:** flat. Hairlines separate regions. Menus and dialogs may carry one soft shadow; nothing else does.
- **Motion:** 120–150 ms state changes only.

## Layout

- **One top bar** with where-am-I on the left (product · record), screen controls in the middle, and a fixed right end that holds the primary action. No toolbar rows stacked under it, and no footers.
- **Steps or sections** as a segmented control or tabs in the top bar when the work moves through stages.
- **Main canvas** takes the remaining space. Side panels open on demand and remember their open state.
- **Tables:** sticky header, 32–40 px rows, hairline dividers, whole row clickable, sort by clicking the header, filters in a header menu.
- **Settings:** a left-aligned column up to about 760 px, label on the left and control on the right.

## Components

- **Buttons, four kinds:** Primary (filled accent, one per screen) · Default (surface with a line border) · Quiet (no border until hover; navigation and icons) · Destructive (red text, with confirmation when the action can't be undone). Disabled buttons give their reason in a tooltip.
- **Menus** open at their anchor, show the current item with a check, and close on Esc or an outside click.
- **Inputs:** the label above or to the left of the field, a 32 px height, the unit inside the field, and a specific error below it only when the value is invalid.
- **Dialogs:** centred, close with Esc, return focus to where it was. Use them only for confirmations and short forms.
- **A button that opens a side panel** uses the side-panel icon, never a chevron. Chevrons mean navigation.

## Before delivering a UI

1. Check the project's references and any prior decisions first.
2. List every visible string, then cut what fails Standards 1–5.
3. Take light and dark screenshots of each state: empty, loading, normal, error.
4. Check that nothing moves when it is used, and that the main canvas is never covered.
5. Show Chris the screenshots. Don't describe the design in place of showing it.
