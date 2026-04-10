import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * India locations map: base `india-map.webp` (987×1207) + Figma pin overlay `Frame 1000006593.webp`
 * (494×604, same aspect). Pins are baked into the frame; no per-city positioning in code.
 */

const MAP_WIDTH = 987;
const MAP_HEIGHT = 1207;
const FRAME_WIDTH = 494;
const FRAME_HEIGHT = 604;

const FRAME_SRC = "/figma/about/Frame%201000006593.webp";

export function AboutIndiaMap({ className }: { className?: string }) {
  return (
    <div
      className={cn("relative w-full", className)}
      role="img"
      aria-label="Map of India with office locations in Chennai, Hyderabad, and Mumbai"
    >
      <div className="relative aspect-[987/1207] w-full overflow-hidden rounded-md">
        <Image
          src="/figma/about/india-map.webp"
          alt=""
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          className="h-full w-full object-contain opacity-95"
          sizes="(min-width:1024px) 420px, (min-width:640px) 380px, 340px"
        />
        <Image
          src={FRAME_SRC}
          alt=""
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain"
          sizes="(min-width:1024px) 420px, (min-width:640px) 380px, 340px"
        />
      </div>
    </div>
  );
}
