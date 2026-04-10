# UI Accessibility Visual Quality Skill

## Purpose
Use this skill to enforce accessibility and visual integrity without sacrificing design fidelity.

## Use When
- A UI implementation is nearing completion.
- A design is visually accurate but needs accessibility validation.
- A final polish pass is needed before signoff.

## Inputs
- Target routes/components.
- Implemented UI state list.
- Any brand constraints that influence contrast or typography.

## Output Contract
- Accessibility baseline report.
- Visual quality checklist result.
- Action list for blocking issues and non-blocking refinements.

## Accessibility Checklist
- Semantics:
  - heading hierarchy is coherent
  - landmarks and roles are sensible
- Keyboard:
  - all interactive controls are reachable
  - focus order is logical
  - visible focus indication is present
- Contrast:
  - text/background contrast is acceptable
  - control boundaries remain perceptible
- Forms:
  - labels and error messaging are clear
  - validation states are identifiable

## Visual Quality Checklist
- Spacing rhythm is consistent and intentional.
- Typography appears balanced at all target breakpoints.
- Icon sizes/alignments match nearby text baselines.
- Borders/shadows/radius are consistent across component families.
- Empty/loading/error states look designed, not accidental.

## Workflow
1. Run semantics and keyboard pass first.
2. Run contrast and state legibility pass.
3. Run fine-grain visual polish pass by section.
4. Document each issue with severity:
   - blocker (must fix)
   - major (should fix now)
   - minor (safe follow-up)
5. Re-test after fixes and close findings.

## Guardrails
- Do not accept visual parity that breaks keyboard usability.
- Do not accept accessible structure that drifts visibly from design without justification.
- Keep fixes minimal and localized unless systemic issue is detected.

## Handoff
- After this pass, run `ui-playwright-visual-verification`.
- For release decision, run `ui-final-review-rubric`.
