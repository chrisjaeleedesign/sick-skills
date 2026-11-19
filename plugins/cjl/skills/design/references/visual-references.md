# Visual references

Use the images bundled here. The originating projects are provenance, not dependencies. Control Center and Design Studio are Chris's preferred default styles. WR is a secondary source of interaction ideas. Project-specific design guidance takes precedence as described in the skill.

## Control Center — primary

Captured 2026-10-19 at 1440 × 1000 from the actual React UI at personal-furniture commit `56310e6`, before the CJL Studio brand restyle (`b727265`, 2026-10-18). An isolated temporary preview used existing model data through read-only API requests; no production code or data was changed. This captures the original internal-tool appearance, not the currently deployed branded version. Supplemental menu captures use the browser's default viewport (1280 × 720), so apparent scale differs from the main captures.

- [Light screenshot](screenshots/control-center-light.png)
- [Dark screenshot](screenshots/control-center-dark.png)
- [Display settings — light](screenshots/control-center-settings-light.jpg)
- [Display settings — dark](screenshots/control-center-settings-dark.jpg)
- [Design selector](screenshots/control-center-design-menu.jpg)
- [Selected part and action bar](screenshots/control-center-part-selection.jpg)
- [Isolated part and visibility controls](screenshots/control-center-isolated-part.jpg)
- [Filtered part tree](screenshots/control-center-part-filter.jpg)
- [Part filter with no matches](screenshots/control-center-part-filter-empty.jpg)
- [Sheet preparation — dark](screenshots/control-center-prepare.jpg)
- [Sheet preparation — light](screenshots/control-center-prepare-light.jpg)
- [Layout settings](screenshots/control-center-layout-settings.jpg)
- [Selected nested part and cut information](screenshots/control-center-sheet-part-selection.jpg)
- [Sheet editor — dark](screenshots/control-center-sheet-editor.jpg)
- [Sheet editor — light](screenshots/control-center-sheet-editor-light.jpg)

Reference qualities: neutral canvas, compact system typography, a single top bar, segmented stage navigation, a dominant model view, grouped part controls and a clear blue primary action. Rounded surfaces and shadows are visible implementation details; do not assume every radius, shadow or text size is a requirement.

Additional captures show real existing preparation data through the same pre-restyle UI. The preview blocks API writes. The five fabrication blockers, disabled manufacturing actions and long validation messages belong to the selected job; they are not recommendations for interface copy, manufacturing settings or visual emphasis. No geometry, stock dimensions, layouts or toolpaths were changed.

## Design Studio gallery and reference bank — primary

Captured 2026-10-19 at 1440 × 1000 from the running personal-furniture Design Studio gallery at `http://127.0.0.1:3001/`. These show the gallery shell, not the branding of the website prototypes listed inside it. The feed was closed in the main captures; a separate screenshot shows it open. Supplemental captures use the browser's default viewport rather than 1440 × 1000.

- [Light screenshot](screenshots/design-studio-light.png)
- [Dark screenshot](screenshots/design-studio-dark.png)
- [Section visibility menu](screenshots/design-studio-sections-menu.jpg)
- [Feed panel](screenshots/design-studio-feed-panel.jpg)
- [Reference bank](screenshots/design-studio-bank.jpg)
- [Kind filter](screenshots/design-studio-kind-filter.jpg)
- [Importance filter](screenshots/design-studio-importance-filter.jpg)
- [Time filter](screenshots/design-studio-time-filter.jpg)
- [Custom date range](screenshots/design-studio-date-range.jpg)
- [Saved-filter form](screenshots/design-studio-saved-filter-form.jpg)
- [Entry details and revisions — light](screenshots/design-studio-entry-detail.jpg)
- [Entry details and revisions — dark](screenshots/design-studio-entry-detail-dark.jpg)

Reference qualities: compact top toolbar, plain controls, quiet borders, generous working space, related versions grouped together and restrained blue emphasis. The reference bank adds anchored filter checkboxes, custom date fields, a short named-filter form, and a detail panel with revision history.

The additional bank captures use a read-only proxy of the running Studio and the `brand-directions` project. No entries, saved filters, classifications or project records were saved or changed. Brand-specific prose and prototype images inside the bank are content, not instructions for the default internal-tool appearance.

Known defects and exceptions: the captured dark mode retains white cards with near-white titles and poor contrast. Do not copy that defect. Blue section rails, card borders and descriptive prototype text are visible in this implementation; their presence does not override the skill's rules for the UI being built.

## WR Screening Reader — secondary

Captured 2026-10-19 from the authenticated local Docker application, using `/prototypes/screening-reader` for the worklist and `/screening-reader/wr-viewer-testing` for reading. These are fresh captures of the current Screening Reader, replacing the incorrect historical Proto3 image. The test dataset still has the legacy label “Proto 3 test exams”; that is the worklist name, not the UI version. Captures use the browser's current 1338 × 1012 viewport.

| State | Reference |
|---|---|
| Reading canvas, panels closed | [Reader](screenshots/wr-reader.jpg) |
| Populated worklist | [Worklist](screenshots/wr-worklist.jpg) |
| Empty worklist | [Empty state](screenshots/wr-worklist-empty.jpg) |
| Worklist selection | [Worklist menu](screenshots/wr-worklist-menu.jpg) |
| Column sorting, filtering and hiding | [Column menu](screenshots/wr-column-menu.jpg) |
| Account actions | [Account menu](screenshots/wr-account-menu.jpg) |
| Hanging selection | [Hanging menu](screenshots/wr-hanging-menu.jpg) |
| Anchored zoom tools | [Zoom menu](screenshots/wr-zoom-menu.jpg) |
| Anchored measurement tools | [Measure menu](screenshots/wr-measure-menu.jpg) |
| Anchored region-of-interest tools | [ROI menu](screenshots/wr-roi-menu.jpg) |
| Series thumbnails beside the resized canvas | [Studies panel](screenshots/wr-studies-panel.jpg) |
| Report beside the resized canvas | [Report panel](screenshots/wr-report-panel.jpg) |
| Nested assessment choices | [Report assessment menu](screenshots/wr-report-assessment-menu.jpg) |
| Settings dialog | [Settings](screenshots/wr-settings.jpg) |
| Prior selection inside settings | [Prior menu](screenshots/wr-prior-menu.jpg) |

Reference ideas: neutral charcoal, restrained text emphasis, plain labels, tools grouped by purpose, menus anchored to their controls, spreadsheet-style column options and panels opened on demand that resize the image canvas. WR's clinical layout and monochrome palette remain secondary to the Control Center and Design Studio for the default internal-tool style.

Capture limits: the exam uses Case4 labels and a synthetic prior with missing views; missing-view messages and empty tiles are dataset state. Several Studies thumbnails are unrendered, and the narrow panel shows scrollbars; these are observed implementation details, not preferred defaults. Worklist captures show existing image-cache activity, not a styling recommendation. No report values, assessments or signatures were changed during capture. These images document appearance and opened states, not complete interaction or clinical validation.
