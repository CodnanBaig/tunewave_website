import { aboutSkills, skillsFooter } from "@/lib/about-content";

/**
 * Figma node `0:1402` — Skills fieldset only (legend “Skills” stays in the page heading).
 * Fieldset: fill `#1278bb`, stroke `#ffffff`, radius 20; progress track `#eeeeee`, fill `#13a89e`, h 15, r 2; no thumb.
 */

function SkillsProgressBar({ value, labelledBy }: { value: number; labelledBy: string }) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div
      className="relative h-[15px] w-full rounded-[2px] bg-[#eeeeee]"
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-labelledby={labelledBy}
    >
      <div
        className="absolute left-0 top-0 h-[15px] rounded-[2px] bg-[#13a89e]"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export function AboutSkillsFieldset() {
  return (
    <div className="w-full max-w-[485px] rounded-[20px] border border-white bg-[#1278bb] px-[33px] pb-[10px] pt-[10px]">
      <div className="w-full max-w-[415px]">
        {aboutSkills.map((row) => {
          const labelId = `skill-${row.label}`;
          return (
            <div key={row.label} className="pb-[15px] pt-2">
              <div
                id={labelId}
                className="mb-4 text-base font-normal leading-[17px] tracking-normal text-white"
              >
                {row.label}
              </div>
              <SkillsProgressBar value={row.value} labelledBy={labelId} />
            </div>
          );
        })}
        <p className="pt-[13px] pb-[14px] text-base font-normal leading-5 text-white">{skillsFooter}</p>
      </div>
    </div>
  );
}
