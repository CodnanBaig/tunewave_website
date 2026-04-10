"use client";

import type { CSSProperties } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SiteCtaButtonProps = {
  href: string;
  label: string;
  className?: string;
  variant?: "nav" | "hero" | "contact";
  fillColor?: string;
  borderColor?: string;
  textColor?: string;
};

export function SiteCtaButton({
  href,
  label,
  className,
  variant = "nav",
  fillColor,
  borderColor,
  textColor,
}: SiteCtaButtonProps) {
  const router = useRouter();

  const cssVars = {
    "--nav-cta-fill": fillColor,
    "--nav-cta-border": borderColor,
    "--nav-cta-text": textColor,
  } as CSSProperties;

  if (variant === "hero") {
    return (
      <Button
        type="button"
        variant="ghost"
        className={cn(
          "group relative inline-flex !h-[61px] !w-[200px] cursor-pointer items-start justify-center !border-0 !bg-transparent !p-0 pt-[10px] hover:!bg-transparent",
          className
        )}
        onClick={() => router.push(href)}
      >
        <span
          className="relative z-[1] inline-flex h-[50px] w-[200px] items-center justify-center rounded-[50px] text-[20px] font-semibold leading-[50px] transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
          style={{
            backgroundColor: fillColor ?? "#ffffff",
            color: textColor ?? "#13a89e",
          }}
        >
          {label}
        </span>
        <span
          className="pointer-events-none absolute left-[-3px] top-[-5px] z-[2] h-[50px] w-[200px] rounded-[25px] border-[3px]"
          style={{ borderColor: borderColor ?? "#1379bb" }}
          aria-hidden
        />
      </Button>
    );
  }

  if (variant === "contact") {
    return (
      <Button
        type="button"
        variant="ghost"
        className={cn(
          "group relative inline-flex !h-[70px] !w-[232px] cursor-pointer items-start justify-center !border-0 !bg-transparent !p-0 pt-[10px] hover:!bg-transparent",
          className
        )}
        onClick={() => router.push(href)}
      >
        <span
          className="relative z-[1] inline-flex h-[50px] w-[200px] items-center justify-center rounded-[50px] text-[18px] font-semibold leading-[50px] transition-transform duration-200 ease-out group-hover:-translate-y-0.5"
          style={{
            backgroundColor: fillColor ?? "#13a89e",
            color: textColor ?? "#ffffff",
          }}
        >
          {label}
        </span>
        <span
          className="pointer-events-none absolute left-1/2 top-[-5px] z-[2] h-[50px] w-[200px] -translate-x-1/2 rounded-[25px] border-[3px] -ml-[3px]"
          style={{ borderColor: borderColor ?? "#1379bb" }}
          aria-hidden
        />
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="ghost"
      className={cn(
        "nav-cta !h-[50px] !w-[150px] cursor-pointer !border-0 !bg-transparent !p-0 hover:!bg-transparent",
        className
      )}
      style={cssVars}
      onClick={() => router.push(href)}
    >
      <span>{label}</span>
    </Button>
  );
}
