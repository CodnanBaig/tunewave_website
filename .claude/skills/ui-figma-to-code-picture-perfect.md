# UI Figma-to-Code Picture Perfect Skill

## Purpose
Use this skill to implement UI from Figma with high visual fidelity, matching layout, spacing, typography, colors, and component behavior as closely as possible.

## Use When
- A user shares a Figma link and asks for exact implementation.
- A feature requires pixel-accurate recreation of an existing design.
- UI updates must preserve design-system consistency while matching new Figma specs.

## Do Not Use When
- The request is backend-only or non-visual.
- The user explicitly wants rough wireframe output.
- No design source exists and discovery is still required.

## Canonical Design Source
- Tunewave Web Figma:
  - https://www.figma.com/design/gctOpjXCFYV1NFmaF0Anmu/Tunewave-Web?node-id=1-820&t=SCU8SIMnc1eTJ9lb-0

## Required Inputs
- Figma URL and target node(s) or frame(s).
- Target route/component path in the codebase.
- Expected viewport coverage:
  - Desktop (1440 or design-native width)
  - Tablet (768)
  - Mobile (390 or 375)
- Allowed tolerance:
  - Spacing/size delta: max 1-2px
  - Typography size delta: max 1px
  - Color delta: effectively none unless design token mismatch is approved

## Output Contract
- Production-ready UI implementation with no placeholders.
- Brief parity report including:
  - implemented nodes/sections
  - known intentional deviations
  - unresolved design ambiguities
- Verification evidence:
  - Desktop, tablet, mobile checks
  - state checks (hover/focus/active/disabled where applicable)

## Workflow
1. Scope the exact frame/node and map it to code targets.
2. Extract visual spec from Figma:
   - frame dimensions, spacing, constraints
   - typography tokens (family/size/weight/line-height/letter-spacing)
   - color tokens and opacity
   - border radius, shadows, strokes
   - interaction variants and states
3. Build structural layout first:
   - match parent containers and spacing hierarchy
   - match alignment and distribution before details
4. Apply tokens and styling:
   - prefer existing tokens/classes
   - if missing, add reusable tokens rather than ad-hoc values
5. Implement state logic and transitions:
   - hover, focus-visible, active, disabled
   - loading/empty/error states if the design implies them
6. Run visual parity pass:
   - compare section by section, top to bottom
   - correct offset drift, text metrics, and icon sizing
7. Validate responsive parity at required breakpoints.
8. Produce parity report and list any explicit design tradeoffs.

## Quality Gates (All Must Pass)
- No hardcoded one-off hacks if a reusable token/component is more appropriate.
- Spacing rhythm is consistent with Figma and local design system.
- Text wraps and truncation behavior match design intent.
- Interactive states are implemented, visible, and accessible.
- No obvious regressions in adjacent sections/components.

## Robustness Guardrails
- Never invent missing values silently. Flag uncertain specs explicitly.
- If Figma and existing product patterns conflict, follow explicit user direction; otherwise keep consistency and document deviation.
- Avoid hidden layout magic numbers unless unavoidable and documented.
- Preserve semantic HTML and keyboard navigation while matching visuals.

## Failure Handling
- Missing design detail:
  - infer from nearest component pattern
  - mark as assumption in parity report
- Token unavailable:
  - introduce token in shared theme layer
  - avoid scattering raw values across files
- Impossible parity due to runtime content variability:
  - preserve visual intent with deterministic fallback rules

## Completion Checklist
- [ ] Desktop parity validated
- [ ] Tablet parity validated
- [ ] Mobile parity validated
- [ ] State variants validated
- [ ] Accessibility baseline validated (focus, contrast, semantics)
- [ ] Known deviations documented

## Handoff
- If token gaps were discovered, run `ui-design-system-extraction`.
- If layout differs across breakpoints, run `ui-responsive-parity`.
- Before final signoff, run `ui-final-review-rubric`.
