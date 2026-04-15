# Tunewave website — knowledge index

1. [CHANGELOG.md](./CHANGELOG.md) — implementation log and deviations

2. **Remotes (2026-04):** `origin` → GitLab `tunewave_website_nextjs`; `github` → `https://github.com/CodnanBaig/tunewave_website.git` (TW-2026-04-15-130). Authenticate with GitHub, then `git push --force-with-lease github main` if replacing divergent `main` on GitHub.

3. **Header (2026-04):** `components/site/site-header.tsx` — `sticky top-0` so the nav shell stays at the top of the viewport on scroll.

4. **Music Promotion fanlink band (2026-04):** `MusicPromotionFanlinkSection` left visual is `public/figma/music-promotion/Container.png`; grid column 1 with `md:order-none`; mobile stacks copy first via `order-1` / `order-2`.

5. **Home FAQ (2026-04):** `components/home/faq-section.tsx` — accordion chevrons use explicit white icon color so they match the dark-section treatment.

6. **Related FAQ (2026-04):** `components/site/related-faq-section.tsx` — `border-b` under each question only (no box), `gap-8` between items; 20/20 triggers, 17px blue chevrons.

7. Shared marketing primitives (2026-04): `components/site/service-hero.tsx` (470px service heroes), `components/site/related-faq-section.tsx` (white-page Related FAQ accordion).

8. **Responsive (2026-04):** Header uses mobile menu below `xl`; `body` uses `overflow-x-hidden`; home marketing headings scale down on small screens; service cards are width-fluid within `max-w-[393px]`.

9. **Motion (2026-04):** `app/template.tsx` + `.tw-site-page-enter` in `globals.css`; mobile sheet/fullscreen overlays use CSS transitions; `.tw-ease-brand` easing utility.

10. **Framer Motion rollout (2026-04):** `components/site/motion-effects.tsx` (`RevealSection`, `ParallaxY`), hero/service hero parallax, section reveal wrappers across all routes.

11. **Footer links (2026-04):** `components/site/site-footer.tsx` now points all footer entries to valid routes/anchors; `app/blog/page.tsx` added for About > Blog.

12. **About hero (2026-04):** `components/about/about-hero.tsx` — logo asset `public/figma/about/Container.png`.

13. **Career job cards (2026-04):** `components/career/career-job-card.tsx` — gradient CTA chip with mail icon, vertically centered with copy on `md+`.

