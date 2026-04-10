import Image from "next/image";

import { cn } from "@/lib/utils";

const SECTION_BREAK = "/figma/exported/section_break.webp";

/** Figma `0:24579` — `py-[50px]`; FAQ `0:24678` — `py-[21px]` around the break. */
export function MusicDistributionSectionDivider({
  density = "default",
}: {
  density?: "default" | "compact";
}) {
  return (
    <div
      className={cn(
        "flex w-full justify-center px-5",
        density === "compact" ? "py-[21px]" : "py-[50px]"
      )}
      aria-hidden
    >
      <Image
        src={SECTION_BREAK}
        alt=""
        width={340}
        height={19}
        className="h-auto w-[340px] max-w-full"
      />
    </div>
  );
}
