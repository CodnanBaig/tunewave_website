# UI Final Review Rubric Skill

## Purpose
Use this skill as the final acceptance gate for UI work before merge or handoff.

## Use When
- Implementation appears complete.
- Visual verification has been run.
- A strict go/no-go decision is needed.

## Inputs
- Target route/component scope.
- Visual verification evidence.
- Accessibility and responsive parity results.

## Scoring Rubric
Score each category from 0 to 5.

- Fidelity:
  - layout, spacing, typography, color, iconography
- Responsiveness:
  - desktop/tablet/mobile parity and resilience
- Interactions:
  - hover/focus/active/disabled/loading state quality
- Accessibility:
  - semantics, keyboard use, focus visibility, legibility
- Maintainability:
  - token use, component reuse, minimal style drift

## Decision Rules
- Ship-ready:
  - no blockers
  - average score >= 4.5
  - no category below 4
- Needs revision:
  - any blocker found
  - average score < 4.5
  - any category below 4

## Final Review Workflow
1. Re-check requested scope against delivered scope.
2. Audit each rubric category with evidence.
3. List blockers and assign severity.
4. Produce final decision and required fixes.
5. Confirm whether follow-up iteration is required.

## Blocker Examples
- Broken focus navigation.
- Major spacing drift from Figma in key sections.
- Mobile overflow or clipped primary actions.
- State visibility failures (hover/focus/disabled ambiguity).

## Output Contract
- Final scorecard by category.
- Blockers list (if any).
- Clear go/no-go recommendation.
- Ordered fix list for next pass.

## Handoff
- If blocked by fidelity, return to `ui-figma-to-code-picture-perfect`.
- If blocked by responsiveness, run `ui-responsive-parity`.
- If blocked by a11y/quality, run `ui-accessibility-visual-quality`.
