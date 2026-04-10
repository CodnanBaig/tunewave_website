# UI Interaction Motion States Skill

## Purpose
Use this skill to implement interactive states and motion behavior that match Figma intent while remaining performant and accessible.

## Use When
- Designs include hover/focus/pressed/disabled states.
- Components include transitions, micro-interactions, or animated reveals.
- Interactions feel visually mismatched despite static layout parity.

## Inputs
- Component or page target.
- Figma variant/state definitions.
- Performance constraints for motion.

## Output Contract
- Complete interactive state implementation.
- Motion behavior summary with durations/easings used.
- Accessibility safeguards for keyboard and reduced-motion users.

## Workflow
1. Enumerate required states:
   - default, hover, focus-visible, active, disabled
   - loading, success, error where relevant
2. Map transitions:
   - properties animated
   - duration, delay, easing
   - trigger conditions
3. Implement state classes and logic:
   - deterministic state precedence
   - no conflicting class stacks
4. Implement motion carefully:
   - prefer transform/opacity over layout-thrashing properties
   - keep timings coherent across component family
5. Add reduced-motion behavior:
   - preserve clarity without unnecessary movement
6. Verify with keyboard, mouse, and touch contexts.

## Quality Gates
- State transitions are smooth and intentional.
- Focus-visible is obvious and usable.
- Disabled state communicates non-interactive behavior clearly.
- Motion does not block task completion or legibility.

## Guardrails
- Avoid decorative motion that fights readability.
- Avoid inconsistent timings between sibling components.
- Do not remove focus outlines without accessible replacement.

## Failure Handling
- Figma lacks motion details:
  - use design-system default timing curve
  - document assumptions
- Performance concerns:
  - simplify animation scope
  - prioritize responsiveness over flourish

## Handoff
- After interaction implementation, run `ui-accessibility-visual-quality`.
- Then run `ui-playwright-visual-verification`.
