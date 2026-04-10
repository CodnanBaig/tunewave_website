# UI Design System Extraction Skill

## Purpose
Use this skill to extract reusable tokens, primitives, and component patterns from Figma and encode them into maintainable implementation rules.

## Use When
- Figma introduces new colors, typography, spacing, radius, shadows, or component variants.
- UI work risks repeated one-off values.
- A picture-perfect implementation should remain scalable after initial delivery.

## Inputs
- Figma file and target nodes/frames.
- Existing theme/token sources in codebase.
- Existing component library patterns.

## Output Contract
- Token mapping table (Figma value -> code token).
- Component primitive map (button/input/card/badge etc).
- Gap report with recommended additions and naming.
- Migration notes for replacing local one-off styles.

## Extraction Workflow
1. Inventory foundations:
   - colors (semantic + raw)
   - typography scale
   - spacing scale
   - radius, borders, shadows
2. Detect repeated component structures:
   - map repeated groups to component primitives
   - identify variant dimensions (size, emphasis, state)
3. Compare against existing tokens:
   - classify as exact-match, near-match, new-token-needed
4. Propose canonical token names:
   - semantic first (for UI meaning)
   - avoid page-specific names
5. Define variant API shape:
   - include defaults and invalid combination rules
6. Create migration guidance:
   - prioritize high-frequency patterns first
   - remove duplicated ad-hoc values incrementally

## Naming Rules
- Prefer semantic tokens: `text.primary`, `surface.muted`, `accent.brand`.
- Avoid context-lock names: `homeHeroBlue`, `pricingCardShadow2`.
- Keep scales monotonic and predictable.

## Quality Gates
- No duplicate tokens representing the same value without semantic reason.
- New tokens fit existing naming taxonomy.
- Component variants cover observed design states.
- Token usage is centralizable and testable.

## Guardrails
- Do not add tokens for single accidental values unless repeated or strategic.
- Do not break existing token contracts without migration notes.
- Avoid mixing semantic and raw naming in same layer.

## Failure Handling
- Ambiguous token intent:
  - infer from nearby usages and naming hierarchy
  - mark uncertainty for user validation
- Large mismatch with current design system:
  - create compatibility layer proposal
  - recommend staged migration sequence

## Handoff
- After token extraction, run `ui-figma-to-code-picture-perfect` for implementation.
- If breakpoints diverge significantly, run `ui-responsive-parity`.
