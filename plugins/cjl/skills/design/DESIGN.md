# DESIGN.md — default look

Chris's default look for software UIs: operator consoles, dashboards, prototypes and agent UIs. Use it on any surface that no project design file covers. The practices and standards that go with it are in [SKILL.md](SKILL.md).

The original Control Center and Design Studio are the primary visual references: neutral greys and almost no fill, one blue accent, a system or Inter typeface, small radii and restrained surfaces. The WR reader is a secondary reference for shared interaction ideas; it does not set the layout or overall appearance. The references are bundled with this skill; access to those projects is not required.

## Visual references

Read [the reference notes and screenshots](references/visual-references.md) when choosing or reviewing the default appearance. Start with the Control Center and Design Studio. Use WR for relevant interaction ideas, not as the default visual style. The notes distinguish preferred qualities, incidental details and known defects; screenshots are examples, not blanket approval of every element.

## Colour

Light and dark modes, both. Accent values come from the original Control Center. The signal colours are a proposal until Chris approves them.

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

## Type, space and shape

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
