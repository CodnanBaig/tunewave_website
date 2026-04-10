# UI Responsive Parity Skill

## Purpose
Use this skill to enforce layout and behavior parity across desktop, tablet, and mobile while preserving the original design intent.

## Use When
- A design must be validated at multiple breakpoints.
- Current implementation matches desktop but drifts on tablet/mobile.
- Component behavior changes based on viewport or input modality.

## Required Breakpoints
- Desktop: 1440 (or provided design width)
- Tablet: 768
- Mobile: 390 (or 375 if that is the design baseline)

## Output Contract
- Breakpoint parity matrix with pass/fail status by section.
- List of breakpoint-specific adjustments made.
- Residual issues and rationale for any approved deviation.

## Workflow
1. Capture baseline at desktop.
2. Evaluate tablet:
   - spacing compression
   - typography scaling rules
   - grid/column collapse behavior
3. Evaluate mobile:
   - stacking order and hierarchy
   - tap target size and spacing
   - overflow/truncation behavior
4. Validate state parity per breakpoint:
   - menus, drawers, accordions, modals, sticky elements
5. Apply responsive refactors with minimal duplication:
   - prefer fluid primitives and shared utilities
   - avoid maintaining three separate component trees
6. Re-run parity matrix and close failures.

## Parity Matrix Template
- Section: Header
  - Desktop: pass/fail
  - Tablet: pass/fail
  - Mobile: pass/fail
- Section: Hero
  - Desktop: pass/fail
  - Tablet: pass/fail
  - Mobile: pass/fail

## Quality Gates
- No horizontal overflow at tested widths.
- No clipped critical text or controls.
- Touch targets are usable on mobile.
- Reading order and visual hierarchy remain consistent.

## Guardrails
- Do not hide important content on smaller screens without explicit design instruction.
- Do not overfit to one device screenshot at expense of nearby widths.
- Keep breakpoint logic maintainable and predictable.

## Failure Handling
- Missing mobile design:
  - infer using established component behavior
  - keep hierarchy and content completeness
  - document assumptions clearly
- Conflicting constraints:
  - prioritize readability and interaction safety
  - annotate divergence from desktop exactness

## Handoff
- After responsive parity, run `ui-playwright-visual-verification`.
- For final acceptance, run `ui-final-review-rubric`.
