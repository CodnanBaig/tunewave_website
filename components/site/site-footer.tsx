import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { footerAboutLinks, footerServices } from "@/lib/home-content";

const social = [
  {
    label: "Instagram",
    href: "/about-us#cultures",
    icon: (
      <svg viewBox="0 0 22 22" width="25" height="25" className="shrink-0" aria-hidden>
        <path
          fill="#1379bb"
          d="M10.946 5.33081C7.84058 5.33081 5.33569 7.83569 5.33569 10.9412C5.33569 14.0466 7.84058 16.5515 10.946 16.5515C14.0515 16.5515 16.5564 14.0466 16.5564 10.9412C16.5564 7.83569 14.0515 5.33081 10.946 5.33081ZM10.946 14.5886C8.93921 14.5886 7.29858 12.9529 7.29858 10.9412C7.29858 8.92944 8.93433 7.2937 10.946 7.2937C12.9578 7.2937 14.5935 8.92944 14.5935 10.9412C14.5935 12.9529 12.9529 14.5886 10.946 14.5886ZM18.0945 5.10132C18.0945 5.82886 17.5085 6.40991 16.7859 6.40991C16.0584 6.40991 15.4773 5.82397 15.4773 5.10132C15.4773 4.37866 16.0632 3.79272 16.7859 3.79272C17.5085 3.79272 18.0945 4.37866 18.0945 5.10132ZM21.8103 6.42944C21.7273 4.67651 21.3269 3.12378 20.0427 1.84448C18.7634 0.565185 17.2107 0.164795 15.4578 0.0769043C13.6511 -0.0256348 8.23608 -0.0256348 6.42944 0.0769043C4.6814 0.159912 3.12866 0.560303 1.84448 1.8396C0.560303 3.1189 0.164795 4.67163 0.0769043 6.42456C-0.0256348 8.2312 -0.0256348 13.6462 0.0769043 15.4529C0.159912 17.2058 0.560303 18.7585 1.84448 20.0378C3.12866 21.3171 4.67651 21.7175 6.42944 21.8054C8.23608 21.908 13.6511 21.908 15.4578 21.8054C17.2107 21.7224 18.7634 21.322 20.0427 20.0378C21.322 18.7585 21.7224 17.2058 21.8103 15.4529C21.9128 13.6462 21.9128 8.23608 21.8103 6.42944ZM19.4763 17.3914C19.0955 18.3484 18.3582 19.0857 17.3962 19.4714C15.9558 20.0427 12.5378 19.9109 10.946 19.9109C9.35425 19.9109 5.9314 20.0378 4.49585 19.4714C3.53882 19.0906 2.80151 18.3533 2.41577 17.3914C1.84448 15.9509 1.97632 12.533 1.97632 10.9412C1.97632 9.34937 1.84937 5.92651 2.41577 4.49097C2.79663 3.53394 3.53394 2.79663 4.49585 2.41089C5.93628 1.8396 9.35425 1.97144 10.946 1.97144C12.5378 1.97144 15.9607 1.84448 17.3962 2.41089C18.3533 2.79175 19.0906 3.52905 19.4763 4.49097C20.0476 5.9314 19.9158 9.34937 19.9158 10.9412C19.9158 12.533 20.0476 15.9558 19.4763 17.3914Z"
        />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "/about-us#brand-assets",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" className="shrink-0" aria-hidden>
        <path
          fill="#1379bb"
          d="M24.2188 12.1094C24.2188 5.41992 18.7988 0 12.1094 0C5.41992 0 0 5.41992 0 12.1094C0 18.1533 4.42822 23.1631 10.2173 24.0723V15.6099H7.14111V12.1094H10.2173V9.44141C10.2173 6.40674 12.0239 4.73047 14.791 4.73047C16.1162 4.73047 17.502 4.9668 17.502 4.9668V7.94531H15.9746C14.4707 7.94531 14.0015 8.87891 14.0015 9.83643V12.1094H17.3599L16.8228 15.6099H14.0015V24.0723C19.7905 23.1631 24.2188 18.1533 24.2188 12.1094Z"
        />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "/music-promotion",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" className="shrink-0" aria-hidden>
        <path
          fill="#1379bb"
          d="M21.2 7.2a2.5 2.5 0 0 0-1.75-1.77C17.88 5 12 5 12 5s-5.88 0-7.45.43A2.5 2.5 0 0 0 2.8 7.2 26.2 26.2 0 0 0 2.5 12c0 1.6.1 3.2.3 4.8a2.5 2.5 0 0 0 1.75 1.77C6.12 19 12 19 12 19s5.88 0 7.45-.43a2.5 2.5 0 0 0 1.75-1.77c.2-1.6.3-3.2.3-4.8 0-1.6-.1-3.2-.3-4.8ZM10 15.25v-6.5L15.5 12 10 15.25Z"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "/about/career",
    icon: (
      <svg viewBox="0 0 24 24" width="25" height="25" className="shrink-0" aria-hidden>
        <path
          fill="#1379bb"
          d="M5.34 8.1a1.92 1.92 0 1 1 0-3.84 1.92 1.92 0 0 1 0 3.84ZM3.6 20.4h3.48V9.42H3.6V20.4Zm5.46 0h3.34v-5.6c0-1.48.28-2.9 2.1-2.9 1.8 0 1.82 1.7 1.82 2.98v5.52h3.35v-6.18c0-3.03-.65-5.36-4.2-5.36-1.7 0-2.83.94-3.3 1.82h-.05V9.42H9.06c.05.8 0 10.98 0 10.98Z"
        />
      </svg>
    ),
  },
  {
    label: "Email",
    href: "mailto:demo@tunewave.com",
    icon: (
      <svg viewBox="0 0 25 19" width="25" height="25" className="shrink-0" aria-hidden>
        <path
          fill="#1379bb"
          d="M24.5264 6.19141C24.7168 6.04004 25 6.18164 25 6.4209V16.4062C25 17.7002 23.9502 18.75 22.6562 18.75H2.34375C1.0498 18.75 0 17.7002 0 16.4062V6.42578C0 6.18164 0.27832 6.04492 0.473633 6.19629C1.56738 7.0459 3.01758 8.125 7.99805 11.7432C9.02832 12.4951 10.7666 14.0771 12.5 14.0674C14.2432 14.082 16.0156 12.4658 17.0068 11.7432C21.9873 8.125 23.4326 7.04102 24.5264 6.19141ZM12.5 12.5C13.6328 12.5195 15.2637 11.0742 16.084 10.4785C22.5635 5.77637 23.0566 5.36621 24.5508 4.19434C24.834 3.97461 25 3.63281 25 3.27148V2.34375C25 1.0498 23.9502 0 22.6562 0H2.34375C1.0498 0 0 1.0498 0 2.34375V3.27148C0 3.63281 0.166016 3.96973 0.449219 4.19434C1.94336 5.36133 2.43652 5.77637 8.91602 10.4785C9.73633 11.0742 11.3672 12.5195 12.5 12.5Z"
        />
      </svg>
    ),
  },
] as const;

function SocialIconLink({ href, label, icon }: { href: string; label: string; icon: ReactNode }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex size-[50px] items-center justify-center rounded-full bg-white text-[#1379bb] transition hover:scale-[1.03]"
    >
      {icon}
    </Link>
  );
}

function serviceHref(item: string) {
  if (item === "Music Distribution") return "/music-distribution";
  if (item === "Rights Management") return "/rights-management";
  if (item === "Music Promotion") return "/music-promotion";
  if (item === "Analytics & Reporting") return "/analytics-reporting";
  if (item === "Music Publishing") return "/music-publishing";
  if (item === "Music Investment") return "/music-investment";
  if (item === "CMS Services") return "/cms-services";
  return "/";
}

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-white/15 px-4 pb-10 pt-12 md:px-8">
      <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
        <div className="space-y-4">
          <Image
            src="/figma/logo-footer.webp"
            alt="Tunewave"
            width={265}
            height={61}
            className="h-auto w-[200px] md:w-[265px]"
          />
          <p className="max-w-sm text-sm leading-relaxed text-[rgb(255_255_255/0.82)]">
            Elevating artists and labels to new heights by streamlining post-production,
            distribution, and growth solutions.
          </p>
          <div className="flex flex-wrap gap-2" aria-label="Social links">
            {social.map((item) => (
              <SocialIconLink key={item.label} href={item.href} label={item.label} icon={item.icon} />
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-3" aria-label="What we do">
          <h3 className="text-lg font-semibold text-white">What we do</h3>
          {footerServices.map((item) => (
            <Link
              key={item}
              href={serviceHref(item)}
              className="text-sm text-[rgb(255_255_255/0.85)] transition hover:text-white"
            >
              {item}
            </Link>
          ))}
        </nav>

        <nav className="flex flex-col gap-3" aria-label="About">
          <h3 className="text-lg font-semibold text-white">About</h3>
          {footerAboutLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-[rgb(255_255_255/0.85)] transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-12 max-w-[1100px] flex flex-col gap-4 border-t border-white/15 pt-8 text-center text-sm text-[rgb(255_255_255/0.75)] md:flex-row md:items-center md:justify-between md:text-left">
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-start" aria-label="Footer navigation">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <Link href="/about-us" className="hover:text-white">
            Company
          </Link>
          <Link href="/about/career" className="hover:text-white">
            Career
          </Link>
          <Link href="/about/career/apply" className="hover:text-white">
            Login
          </Link>
          <Link href="/about/career/apply" className="hover:text-white">
            Contact US
          </Link>
        </nav>
        <p>©2026 VSKR Tunewave Music LLP. All rights Reserved.</p>
      </div>
    </footer>
  );
}
