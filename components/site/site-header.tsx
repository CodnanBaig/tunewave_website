"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { type ReactNode, useEffect, useId, useState } from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SiteCtaButton } from "@/components/site/site-cta-button";
import { aboutMenu, navItems, whatWeDoMenu } from "@/lib/home-content";
import { cn } from "@/lib/utils";

/**
 * Mobile menu layout (viewport below `xl`):
 * - `sheet` — compact white panel sliding in from the right (original).
 * - `fullscreen` — full-viewport brand gradient, large type, sectioned list (alternative).
 */
export type MobileNavPresentation = "sheet" | "fullscreen";

/** Change to `"sheet"` to use the white right-hand drawer instead. */
export const mobileNavPresentation: MobileNavPresentation = "fullscreen";

const menuContentClass =
  "min-w-[220px] rounded-[15px] border-2 border-[#13a89e] bg-white p-0 py-1 text-[#3165d6] shadow-lg";

const menuItemClass =
  "rounded-none px-4 py-3 text-base font-normal text-[#3165d6] focus:bg-[#f7f7f7]";

function navPillClass(active: boolean) {
  return cn("nav-pill", active ? "nav-pill--active" : "nav-pill--idle");
}

function MobileNavLinkSheet({
  href,
  children,
  active,
  onNavigate,
}: {
  href: string;
  children: ReactNode;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "rounded-lg px-3 py-3 text-base font-medium tw-ease-brand transition-colors duration-200 motion-reduce:transition-none",
        /* `body` is white text + `a { color: inherit }` — force readable blues inside the drawer */
        active
          ? "bg-[#dbeafe] !text-[#15427b] font-semibold ring-1 ring-[#3165d6]/15"
          : "!text-tw-copy-blue hover:bg-neutral-100"
      )}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

function MobileNavLinkFullscreen({
  href,
  children,
  active,
  onNavigate,
}: {
  href: string;
  children: ReactNode;
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "block rounded-2xl px-4 py-3.5 text-lg font-medium leading-snug tw-ease-brand transition-colors duration-200 !text-white motion-reduce:transition-none",
        active
          ? "bg-white/20 font-semibold ring-1 ring-white/35 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.12)]"
          : "hover:bg-white/10 active:bg-white/15"
      )}
      aria-current={active ? "page" : undefined}
    >
      {children}
    </Link>
  );
}

function MobileNavSectionLabelFullscreen({ children }: { children: ReactNode }) {
  return (
    <p className="mb-2 mt-8 px-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55 first:mt-2">
      {children}
    </p>
  );
}

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileNavTitleId = useId();

  const whatWeDoActive = whatWeDoMenu.some((item) => pathname === item.href);
  const aboutActive = aboutMenu.some((item) => pathname === item.href);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const logo = (
    <Link
      href="/"
      className="min-w-0 max-w-full shrink-0 justify-self-start"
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
  );

  return (
    <header className="nav-shell sticky top-0 z-20 w-full">
      {/* Mobile / tablet: logo, login, menu — desktop nav needs ~1280px horizontal space */}
      <div className="xl:hidden">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 pt-[36px] pb-[14px]">
          {logo}
          <div className="flex shrink-0 items-center gap-2">
            <SiteCtaButton href="#login" label="Login" />
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-full border border-neutral-200 bg-white !text-tw-copy-blue shadow-sm tw-ease-brand transition duration-200 hover:bg-neutral-50 active:scale-95 motion-reduce:active:scale-100 focus-visible:outline focus-visible:ring-2 focus-visible:ring-[#13a89e]/40"
              aria-expanded={mobileOpen}
              aria-controls="site-mobile-nav"
              aria-labelledby={mobileNavTitleId}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-6" aria-hidden />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden xl:block">
        <nav
          className="mx-auto grid max-w-[1280px] grid-cols-[minmax(0,263px)_minmax(0,780px)_216px] items-center gap-x-0 px-0 pt-[36px] pb-[14px]"
          aria-label="Main navigation"
        >
          {logo}

          <div className="flex h-12 min-w-0 w-full max-w-[780px] items-center justify-center justify-self-center gap-0">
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

          <div className="flex h-[62px] w-[216px] items-start justify-end justify-self-end pt-[10px] pr-[10px]">
            <SiteCtaButton href="#login" label="Login" />
          </div>
        </nav>
      </div>

      <div className="xl:hidden">
        {mobileNavPresentation === "sheet" ? (
          <>
            <button
              type="button"
              className={cn(
                "fixed inset-0 z-40 bg-black/40 tw-ease-brand transition-opacity duration-300 motion-reduce:transition-none",
                mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
              )}
              aria-hidden={!mobileOpen}
              aria-label="Close menu"
              tabIndex={-1}
              onClick={closeMobile}
            />
            <div
              id="site-mobile-nav"
              role="dialog"
              aria-modal={mobileOpen}
              aria-hidden={!mobileOpen}
              aria-labelledby={mobileNavTitleId}
              className={cn(
                "fixed inset-y-0 right-0 z-50 flex w-[min(100%,20rem)] flex-col border-l border-neutral-200 bg-white text-tw-copy-blue shadow-2xl tw-ease-brand will-change-transform transition-transform duration-300 motion-reduce:transition-none",
                mobileOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
              )}
              inert={!mobileOpen}
            >
                <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
                  <span id={mobileNavTitleId} className="text-lg font-semibold !text-tw-copy-blue">
                    Menu
                  </span>
                  <button
                    type="button"
                    className="inline-flex size-10 items-center justify-center rounded-full !text-tw-copy-blue hover:bg-neutral-100 focus-visible:outline focus-visible:ring-2 focus-visible:ring-[#13a89e]/40"
                    onClick={closeMobile}
                  >
                    <X className="size-6" aria-hidden />
                    <span className="sr-only">Close menu</span>
                  </button>
                </div>
                <nav
                  className="flex flex-col gap-1 overflow-y-auto overscroll-contain px-3 py-4"
                  aria-label="Mobile"
                >
                  {navItems.map((item) => (
                    <MobileNavLinkSheet
                      key={item.label}
                      href={item.href}
                      active={pathname === item.href}
                      onNavigate={closeMobile}
                    >
                      {item.label}
                    </MobileNavLinkSheet>
                  ))}

                  <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wide !text-[#3165d6]/75">
                    What we do
                  </p>
                  {whatWeDoMenu.map((item) => (
                    <MobileNavLinkSheet
                      key={item.label}
                      href={item.href}
                      active={pathname === item.href}
                      onNavigate={closeMobile}
                    >
                      {item.label}
                    </MobileNavLinkSheet>
                  ))}

                  <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wide !text-[#3165d6]/75">
                    About
                  </p>
                  {aboutMenu.map((item) => (
                    <MobileNavLinkSheet
                      key={item.label}
                      href={item.href}
                      active={pathname === item.href}
                      onNavigate={closeMobile}
                    >
                      {item.label}
                    </MobileNavLinkSheet>
                  ))}
                </nav>
              </div>
          </>
        ) : (
            <div
              id="site-mobile-nav"
              role="dialog"
              aria-modal={mobileOpen}
              aria-hidden={!mobileOpen}
              aria-labelledby={mobileNavTitleId}
              className={cn(
                "fixed inset-0 z-50 flex flex-col bg-[linear-gradient(145deg,var(--color-tw-surface-left)_0%,var(--color-tw-surface-right)_55%,#0f6b8a_100%)] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] text-white shadow-[inset_0_1px_0_0_rgb(255_255_255/0.08)] tw-ease-brand will-change-[opacity,transform] transition-[opacity,transform] duration-300 motion-reduce:transition-none",
                mobileOpen
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none translate-y-3 scale-[0.99] opacity-0 motion-reduce:translate-y-0 motion-reduce:scale-100"
              )}
              inert={!mobileOpen}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/20 px-4 py-4">
                <span id={mobileNavTitleId} className="figma-display text-2xl tracking-tight !text-white">
                  Menu
                </span>
                <button
                  type="button"
                  className="inline-flex size-12 items-center justify-center rounded-full border border-white/25 bg-white/10 !text-white backdrop-blur-sm tw-ease-brand transition duration-200 hover:bg-white/20 active:scale-95 motion-reduce:active:scale-100 focus-visible:outline focus-visible:ring-2 focus-visible:ring-white/50"
                  onClick={closeMobile}
                >
                  <X className="size-7" aria-hidden strokeWidth={2.25} />
                  <span className="sr-only">Close menu</span>
                </button>
              </div>
              <nav
                className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 py-2"
                aria-label="Mobile"
              >
                {navItems.map((item) => (
                  <MobileNavLinkFullscreen
                    key={item.label}
                    href={item.href}
                    active={pathname === item.href}
                    onNavigate={closeMobile}
                  >
                    {item.label}
                  </MobileNavLinkFullscreen>
                ))}

                <MobileNavSectionLabelFullscreen>What we do</MobileNavSectionLabelFullscreen>
                {whatWeDoMenu.map((item) => (
                  <MobileNavLinkFullscreen
                    key={item.label}
                    href={item.href}
                    active={pathname === item.href}
                    onNavigate={closeMobile}
                  >
                    {item.label}
                  </MobileNavLinkFullscreen>
                ))}

                <MobileNavSectionLabelFullscreen>About</MobileNavSectionLabelFullscreen>
                {aboutMenu.map((item) => (
                  <MobileNavLinkFullscreen
                    key={item.label}
                    href={item.href}
                    active={pathname === item.href}
                    onNavigate={closeMobile}
                  >
                    {item.label}
                  </MobileNavLinkFullscreen>
                ))}
              </nav>
            </div>
        )}
      </div>
    </header>
  );
}
