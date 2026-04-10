import Image from "next/image";

import { musicDistributionPlatforms } from "@/lib/music-distribution-content";

export function MusicDistributionPlatforms() {
  return (
    <section className="px-5 pb-8 pt-4 md:pb-12 md:pt-6" aria-labelledby="platforms-heading">
      <div className="mx-auto max-w-[1300px]">
        <h2
          id="platforms-heading"
          className="mb-8 text-center text-3xl font-semibold text-neutral-900 md:mb-10 md:text-[40px]"
        >
          {musicDistributionPlatforms.title}
        </h2>
        <div className="space-y-4 md:space-y-5">
          {musicDistributionPlatforms.rows.map((src) => (
            <div key={src} className="relative w-full overflow-hidden rounded-lg border border-neutral-100 bg-neutral-50">
              <Image
                src={src}
                alt=""
                width={1300}
                height={50}
                className="h-auto w-full object-cover object-center"
                sizes="(max-width:768px) 100vw, 1300px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
