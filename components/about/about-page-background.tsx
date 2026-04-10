import Image from "next/image";

/** Full-viewport decorative layer for `/about-us` only (not home `blur.webp` — that stays on the home hero). */
const ABOUT_BG_SRC = "/figma/about/Background%20Icons%20About%20Page.webp";

export function AboutPageBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <Image
        src={ABOUT_BG_SRC}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-top opacity-35 mix-blend-soft-light"
      />
    </div>
  );
}
