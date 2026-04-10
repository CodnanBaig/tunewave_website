"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SiteCtaButton } from "@/components/site/site-cta-button";
import { aboutMenu, navItems, whatWeDoMenu } from "@/lib/home-content";
import { cn } from "@/lib/utils";

const menuContentClass =
  "min-w-[220px] rounded-[15px] border-2 border-[#13a89e] bg-white p-0 py-1 text-[#3165d6] shadow-lg";

const menuItemClass =
  "rounded-none px-4 py-3 text-base font-normal text-[#3165d6] focus:bg-[#f7f7f7]";

function navPillClass(active: boolean) {
  return cn("nav-pill", active ? "nav-pill--active" : "nav-pill--idle");
}

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();

  const whatWeDoActive = whatWeDoMenu.some((item) => pathname === item.href);
  const aboutActive = aboutMenu.some((item) => pathname === item.href);

  return (
    <header className="nav-shell relative z-20 w-full">
      <nav
        className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-y-3 px-4 pt-[36px] pb-[14px] sm:grid-cols-[minmax(0,263px)_minmax(0,780px)_216px] sm:gap-x-0 sm:gap-y-0 md:px-0"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="min-w-0 max-w-full justify-self-start sm:justify-self-start"
          aria-label="Tunewave home"
        >
          <Image
            src="/figma/logo-header.webp"
            alt="Tunewave"
            width={683}
            height={135}
            priority
            className="h-10 w-auto max-w-full sm:h-[48px] md:h-[52px]"
          />
        </Link>

        <div className="flex h-12 w-[780px] items-center justify-center gap-0 sm:justify-self-center">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={navPillClass(active)}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                navPillClass(whatWeDoActive),
                "mr-[13px] cursor-pointer bg-transparent font-[inherit] shadow-none"
              )}
            >
              What We Do
              <ChevronDown className="size-4" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className={menuContentClass}>
              {whatWeDoMenu.map((item) => (
                <DropdownMenuItem
                  key={item.label}
                  className={menuItemClass}
                  onClick={() => router.push(item.href)}
                >
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger
              className={cn(
                navPillClass(aboutActive),
                "mr-[13px] cursor-pointer bg-transparent font-[inherit] shadow-none"
              )}
            >
              About
              <ChevronDown className="size-4" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className={menuContentClass}>
              {aboutMenu.map((item) => (
                <DropdownMenuItem
                  key={item.label}
                  className={menuItemClass}
                  onClick={() => router.push(item.href)}
                >
                  {item.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

        </div>

        <div className="flex h-[62px] w-[216px] items-start justify-end pt-[10px] pr-[10px] justify-self-end sm:justify-self-end">
          <SiteCtaButton href="#login" label="Login" />
        </div>
      </nav>
    </header>
  );
}
