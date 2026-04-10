import Image from "next/image";
import type { ReactNode } from "react";

import { AboutLanguageProficiencyFieldset } from "@/components/about/about-language-proficiency-fieldset";
import { AboutSkillsFieldset } from "@/components/about/about-skills-fieldset";
import {
  aboutClients,
  aboutFavouriteColours,
  aboutHobbies,
  aboutMission,
  aboutSummary,
} from "@/lib/about-content";
import { cn } from "@/lib/utils";

const swatchTone: Record<string, string> = {
  "#15A79F": "bg-[#15A79F]",
  "#1277BA": "bg-[#1277BA]",
  "#ffffff": "border-2 border-white/50 bg-white",
};

function ProfileCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[20px] border border-white/40 bg-[#1278bb] p-6 shadow-[0_8px_24px_rgba(0,0,0,0.12)] md:p-8",
        className
      )}
    >
      {children}
    </div>
  );
}

export function AboutProfileSection() {
  return (
    <section id="profile" className="px-4 pb-12 md:px-8 md:pb-20">
      <div className="mx-auto grid max-w-[1100px] gap-8 md:grid-cols-2 md:gap-10">
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="figma-display text-[56px] leading-none text-white md:text-[70px]">Summary</h2>
            <ProfileCard className="mt-4">
              <div className="space-y-4 text-lg leading-relaxed text-white/95">
                {aboutSummary.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            </ProfileCard>
          </div>

          <div>
            <h2 className="figma-display text-[56px] leading-none text-white md:text-[70px]">Skills</h2>
            <div className="mt-4">
              <AboutSkillsFieldset />
            </div>
          </div>

          <div>
            <h2 className="figma-display text-[56px] leading-none text-white md:text-[70px]">Hobbies</h2>
            <ProfileCard className="mt-4">
              <div className="grid grid-cols-3 gap-4 text-center">
                {aboutHobbies.map((h) => (
                  <div key={h.label} className="flex flex-col items-center gap-3">
                    <Image
                      src={h.image}
                      alt=""
                      width={h.width}
                      height={h.height}
                      className="size-20 object-contain md:size-24"
                    />
                    <p className="whitespace-pre-line text-lg leading-snug text-white">{h.label}</p>
                  </div>
                ))}
              </div>
            </ProfileCard>
          </div>
        </div>

        <div className="flex flex-col gap-8">
          <div>
            <h2 className="figma-display text-[56px] leading-none text-white md:text-[70px]">Mission</h2>
            <ProfileCard className="mt-4 min-h-[200px]">
              <p className="text-lg leading-relaxed text-white/95">{aboutMission}</p>
            </ProfileCard>
          </div>

          <div>
            <h2 className="figma-display text-[56px] leading-none text-white md:text-[70px]">Clients</h2>
            <ProfileCard className="mt-4">
              <div className="flex flex-col gap-6 md:gap-8">
                <div className="grid grid-cols-3 justify-items-center gap-4 md:gap-8">
                  {aboutClients.slice(0, 3).map((c) => (
                    <div key={c.label} className="flex w-[72px] flex-col items-center gap-2 text-center md:w-20">
                      <Image
                        src="/figma/about/client-icon.webp"
                        alt=""
                        width={64}
                        height={64}
                        className="size-14 object-contain md:size-16"
                      />
                      <p className="whitespace-pre-line text-lg leading-tight text-white">{c.label}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-center">
                  <div className="grid grid-cols-2 gap-4 md:gap-8">
                    {aboutClients.slice(3, 5).map((c) => (
                      <div key={c.label} className="flex w-[72px] flex-col items-center gap-2 text-center md:w-20">
                        <Image
                          src="/figma/about/client-icon.webp"
                          alt=""
                          width={64}
                          height={64}
                          className="size-14 object-contain md:size-16"
                        />
                        <p className="whitespace-pre-line text-lg leading-tight text-white">{c.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ProfileCard>
          </div>

          <div>
            <h2 className="figma-display text-[56px] leading-none text-white md:text-[70px]">
              Language Proficiency
            </h2>
            <div className="mt-4">
              <AboutLanguageProficiencyFieldset />
            </div>
          </div>

          <div>
            <h2 className="figma-display text-[56px] leading-none text-white md:text-[70px]">
              Favourite Colours
            </h2>
            <ProfileCard className="mt-4">
              <div className="flex flex-wrap items-end justify-center gap-10 md:justify-between">
                {aboutFavouriteColours.map((c) => (
                  <div key={c.hex} className="flex flex-col items-center gap-3">
                    <div
                      className={cn(
                        "size-24 rounded-full shadow-md md:size-28",
                        swatchTone[c.hex] ?? "bg-white"
                      )}
                    />
                    <span className="text-lg text-white">{c.label}</span>
                  </div>
                ))}
              </div>
            </ProfileCard>
          </div>
        </div>
      </div>
    </section>
  );
}
