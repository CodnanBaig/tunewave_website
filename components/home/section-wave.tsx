import Image from "next/image";

export function SectionWave() {
  return (
    <div className="pointer-events-none relative z-[1] -mt-px w-full" aria-hidden>
      <Image
        src="/figma/Vector 290.webp"
        alt=""
        width={1440}
        height={55}
        className="block h-auto w-full"
        sizes="100vw"
      />
    </div>
  );
}
