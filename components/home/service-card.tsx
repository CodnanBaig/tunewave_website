import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";

type ServiceCardProps = {
  title: readonly [string, string];
  image: string;
  width: number;
  height: number;
  href: string;
  tone?: "teal" | "green";
  imageTop?: number;
  titleWidth?: number;
  arrowLeft?: number;
};

export function ServiceCard({
  title,
  image,
  width,
  height,
  href,
  tone = "teal",
  imageTop = 20,
  titleWidth = 140,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative mx-auto block w-full max-w-[393px] transition-transform duration-200 hover:-translate-y-0.5",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/80"
      )}
    >
      <div
        className={cn(
          "absolute left-[6px] right-[6px] top-[13px] h-[295px] rounded-[22px]",
          tone === "green" ? "bg-[#15a79f]" : "bg-[#13a89e]"
        )}
        aria-hidden
      />
      <div className="relative z-[1] mx-auto h-[295px] w-[calc(100%-12px)] max-w-[387px] rounded-[18px] bg-white">
        <div className="relative h-[210px]">
          <Image
            src={image}
            alt=""
            width={width}
            height={height}
            className="absolute left-1/2 h-auto w-auto max-w-[min(100%,190px)] -translate-x-1/2 object-contain"
            style={{ top: `${imageTop}px` }}
          />
        </div>
        <h3
          className="mx-auto max-w-full px-2 text-center text-2xl font-semibold leading-[28.8px] text-[#13a89e] sm:px-0"
          style={{ maxWidth: titleWidth }}
        >
          {title[0]}
          <br />
          {title[1]}
        </h3>
        <svg
          className="absolute bottom-8 right-4 md:bottom-10 md:right-5"
          width="25"
          height="23"
          viewBox="0 0 25 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path d="M1 11.5H22" stroke="#13A89E" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 2L23 11.5L14 21" stroke="#13A89E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </Link>
  );
}
