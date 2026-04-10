# UI Full Site Orchestration - Tunewave

## Purpose
Orchestrate parallel agents to deliver a picture-perfect Tunewave website implementation from Figma, running multiple workflow phases concurrently for maximum efficiency.

## Figma Source
- **Canonical Figma**: https://www.figma.com/design/gctOpjXCFYV1NFmaF0Anmu/Tunewave-Web?node-id=1-820

## Execution Strategy

### Phase 1: Parallel - Design System + Component Inventory
Launch two agents concurrently:
1. **Agent A**: Run `ui-design-system-extraction` on the Figma file
2. **Agent B**: Map all page sections/frames and identify component boundaries

### Phase 2: Parallel - Component Implementation
Based on Phase 1 output, launch multiple agents in parallel:
- Each agent implements a different page section or component group
- Agents use `ui-figma-to-code-picture-perfect` principles
- Coordinate token usage from Phase 1

### Phase 3: Parallel - Quality Validation
Launch agents concurrently for:
- **Agent A**: Run `ui-responsive-parity` across all breakpoints
- **Agent B**: Run `ui-interaction-motion-states` on all interactive elements
- **Agent C**: Run `ui-accessibility-visual-quality` audit

### Phase 4: Integration + Verification
- Merge all component implementations
- Run `ui-playwright-visual-verification` for regression testing
- Run `ui-final-review-rubric` for final sign-off

## Orchestration Prompt

```
You are orchestrating a full Tunewave website implementation from Figma.

## Figma Source
https://www.figma.com/design/gctOpjXCFYV1NFmaF0Anmu/Tunewave-Web?node-id=1-820

## Your Task
1. First, use WebFetch to examine the Figma file and understand the design structure
2. Launch parallel agents for independent work streams:
   - Design system extraction (tokens, colors, typography, spacing)
   - Page/component mapping and prioritization
3. Based on findings, coordinate component implementation across parallel agents
4. Run parallel validation: responsive, interaction, accessibility
5. Integration review and final verification

## Tech Stack
- Next.js 16.2.2 with App Router
- Tailwind CSS v4 (CSS-based config)
- TypeScript
- pnpm

## Key Constraints
- Follow Tailwind v4 patterns (@import "tailwindcss", @theme inline)
- Use Next.js 16 conventions (check node_modules/next/dist/docs/)
- Maintain design token consistency across all components
- Ensure WCAG 2.1 AA accessibility compliance

## Output
A complete, production-ready Tunewave website with:
- All pages/components implemented
- Design tokens extracted and applied
- Responsive across mobile/tablet/desktop
- All interactions and states working
- Accessible (keyboard nav, screen reader, color contrast)
- Visual regression tests passing
```

## Handoff Notes
- If Figma updates mid-workflow, re-run `ui-design-system-extraction` for affected sections
- Track component completion in memory for integration phase
- All agents should report blockers immediately for reallocation
