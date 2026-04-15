import Link from "next/link";
import { Mail } from "lucide-react";

import { careerApplyUrl, type CareerJob } from "@/lib/career-content";
import { cn } from "@/lib/utils";

export function CareerJobCard({ job, className }: { job: CareerJob; className?: string }) {
  return (
    <Link
      href={careerApplyUrl(job.id)}
      className={cn(
        "block rounded-[25px] bg-white px-6 py-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] transition hover:shadow-[0_12px_40px_rgba(0,0,0,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:px-10 md:py-5",
        className
      )}
      aria-label={`Apply for ${job.title}`}
    >
      <article className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-semibold leading-6 text-tw-teal md:text-2xl md:leading-6">{job.title}</h2>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-base leading-5 text-[#333333]">
            {job.bullets.map((line, i) => (
              <li key={`${job.id}-${i}`}>{line}</li>
            ))}
          </ul>
          <p className="mt-4 text-base leading-5 text-[#333333]">{job.requirement}</p>
        </div>
        {/* Final CTA: 90×90 gradient, mail icon centered in circle; column vertically centered with copy on md+ */}
        <div className="flex shrink-0 justify-center md:justify-end" aria-hidden>
          <span className="flex size-[90px] shrink-0 items-center justify-center rounded-full bg-[linear-gradient(90deg,var(--color-tw-surface-left),var(--color-tw-surface-right))] text-white">
            <Mail className="size-9" strokeWidth={1.75} aria-hidden />
          </span>
        </div>
      </article>
    </Link>
  );
}
