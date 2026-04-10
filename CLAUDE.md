# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16.2.2 website project using the App Router. It uses pnpm as the package manager.

## Commands

```bash
pnpm dev      # Start development server on http://localhost:3000
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## Tech Stack

- **Framework**: Next.js 16.2.2 (App Router)
- **React**: 19.2.4
- **Styling**: Tailwind CSS v4 (configured via `@tailwindcss/postcss`, not a tailwind.config.js file)
- **Language**: TypeScript
- **Package Manager**: pnpm

## Important: Next.js 16 Breaking Changes

This version of Next.js has breaking changes from earlier versions. Before writing any code, read the relevant guide in `node_modules/next/dist/docs/`. Heed any deprecation notices.

## UI Workflow Skills

This project has UI skills for Figma-to-code implementation. Use `/ui-fullsite-tunewave` to orchestrate a complete Tunewave website implementation from the Figma design using parallel agents.

Individual skills available:
- `/ui-design-system-extraction` - Extract design tokens from Figma
- `/ui-figma-to-code-picture-perfect` - Pixel-perfect implementation
- `/ui-responsive-parity` - Responsive validation
- `/ui-interaction-motion-states` - Interactions/animations
- `/ui-accessibility-visual-quality` - Accessibility audit
- `/ui-playwright-visual-verification` - Visual regression tests
- `/ui-final-review-rubric` - Final delivery checklist

Canonical Figma: https://www.figma.com/design/gctOpjXCFYV1NFmaF0Anmu/Tunewave-Web

## Architecture

- `app/` - Next.js App Router pages and layouts
  - `layout.tsx` - Root layout with Geist font configuration
  - `page.tsx` - Home page component
  - `globals.css` - Global styles using Tailwind v4's `@import "tailwindcss"` syntax
- `public/` - Static assets
- `app/layout.tsx` exports a `metadata` object for page metadata

## Path Aliases

`@/*` maps to the project root (e.g., `@/components` resolves to `./components`)

## CSS/Tailwind Notes

Tailwind v4 uses CSS-based configuration. Custom theme variables are defined in `globals.css` under `@theme inline {}`. The dark mode uses `prefers-color-scheme: dark` media query with CSS variables.
