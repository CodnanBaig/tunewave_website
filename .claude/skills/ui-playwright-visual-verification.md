# UI Playwright Visual Verification Skill

## Purpose
Use this skill to verify UI parity and prevent regressions using repeatable screenshot-based validation.

## Use When
- A UI implementation from Figma is complete or near complete.
- You need desktop/tablet/mobile visual evidence.
- A refactor risks visual regressions in key routes/components.

## Inputs
- Target URLs/routes.
- Viewport list:
  - desktop: 1440x900
  - tablet: 768x1024
  - mobile: 390x844
- State scenarios to capture:
  - default
  - hover/focus where meaningful
  - open menus/modals/accordions if present

## Output Contract
- Screenshot set for each target route and viewport.
- Verification log with pass/fail by section.
- Regression list with severity and likely root cause.

## Workflow
1. Ensure app is running and reachable.
2. Capture baseline screenshots for each route and viewport.
3. Trigger critical UI states and capture state-specific screenshots.
4. Compare visually to Figma references and previous baseline.
5. Flag differences:
   - layout shift
   - typography mismatch
   - spacing mismatch
   - color/state mismatch
6. Feed issues back into implementation loop and repeat until pass.

## Quality Gates
- All required routes captured at all required viewports.
- No blocking visual regressions remain.
- Known differences are explicitly documented and approved.

## Guardrails
- Do not rely on single-viewport screenshots for signoff.
- Do not skip interactive state screenshots when stateful controls exist.
- Keep capture conditions deterministic (same zoom, viewport, and seeded data if applicable).

## Failure Handling
- Flaky visual output:
  - stabilize page state before capture
  - wait for fonts/images/animations to settle
- Dynamic data drift:
  - use seeded/mock-like stable inputs when possible
  - annotate unavoidable variance

## Handoff
- After verification pass, run `ui-final-review-rubric`.
