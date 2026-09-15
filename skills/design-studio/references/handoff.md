# Implementation handoff

Use this workflow only when the user selects a prototype or explicitly requests promotion, handoff, or implementation from it.

## Produce the brief

Read the selected prototype, its screenshots, manifest record, and relevant feed items. Distill the accepted design rather than copying the chronological history.

Include only applicable sections:

- Selected project, family, version, and reference URLs
- Experience goal
- Visual primitives: type, color, spacing, surfaces, controls, and layout rules
- Screens and reusable interface parts
- User journeys
- Interactions, transitions, and keyboard behavior
- Loading, empty, error, selected, and permission states
- Responsive and accessibility behavior
- Accepted decisions and important rejected alternatives
- Data or backend assumptions that affect the experience
- Open questions

Describe observable behavior and visual intent. Do not prescribe production architecture unless it was explicitly decided.

## Create the implementation record

When the user asks to promote or hand off the design, confirm the repository and check for a matching open GitHub issue. Update that issue or create one concise issue containing the brief. Link the selected prototype, durable screenshots, and subsequent pull request. Do not create an issue merely because the user likes a direction.

Add a `handoff` feed item with the issue URL. Because `.agents/design/` is normally ignored, never claim a local prototype URL is durable across machines. Export only the selected screenshots or reference material required by the implementation; do not commit the entire Studio.
