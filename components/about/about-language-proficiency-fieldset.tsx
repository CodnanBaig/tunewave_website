import { aboutLanguages } from "@/lib/about-content";

/**
 * Figma node `0:1544` — Language Proficiency fieldset (legend stays as page heading).
 * Fieldset: fill `#1278bb`, stroke `#ffffff`, radius 20; rows are two columns (label | meter).
 * Track `#eeeeee`, fill `#13a89e`, bar height 2px, radius 2px; circular thumb 20×20 `#13a89e`.
 */

function LanguageMeterBar({ value, labelledBy }: { value: number; labelledBy: string }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div
      className="relative h-[2px] w-full min-w-0 rounded-[2px] bg-[#eeeeee]"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-labelledby={labelledBy}
    >
      <div
        className="absolute left-0 top-0 h-[2px] rounded-[2px] bg-[#13a89e]"
        style={{ width: `${pct}%` }}
      >
        <span
          className="absolute right-0 top-1/2 size-5 -translate-y-1/2 translate-x-1/2 rounded-full bg-[#13a89e]"
          aria-hidden
        />
      </div>
    </div>
  );
}

export function AboutLanguageProficiencyFieldset() {
  return (
    <div className="w-full max-w-[485px] rounded-[20px] border border-white bg-[#1278bb] px-[33px] py-[10px]">
      <div className="mx-auto w-full max-w-[415px] space-y-5">
        {aboutLanguages.map((row) => {
          const labelId = `lang-${row.label}`;
          return (
            <div
              key={row.label}
              className="grid w-full grid-cols-2 items-center gap-0"
            >
              <div className="min-w-0 px-2.5 py-2.5">
                <span id={labelId} className="text-base font-normal leading-4 text-white">
                  {row.label}
                </span>
              </div>
              <div className="min-w-0 px-2.5 py-2.5">
                <div className="flex min-h-[22px] items-center">
                  <LanguageMeterBar value={row.value} labelledBy={labelId} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
