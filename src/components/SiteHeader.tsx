"use client";

import { useState, type KeyboardEvent } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

import { SaalyMark } from "@/components/Logo";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  /** The live site opens a mega-menu from these two. The panel contents could
   *  not be extracted, so they render as inert triggers with the chevron only. */
  hasDropdown: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Product", hasDropdown: true },
  { label: "Pricing", hasDropdown: false },
  { label: "Resources", hasDropdown: true },
  { label: "About", hasDropdown: false },
];

const MOBILE_MENU_ID = "site-header-mobile-menu";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// padding 8px 12px · radius 6px · Inter 14/500 · line-height 19.6px · #515154
const NAV_ITEM_CLASS = cn(
  "flex items-center gap-1.5 rounded-[6px] px-3 py-2",
  "text-[14px] leading-[19.6px] font-medium text-muted-ink",
  "transition-colors duration-150 hover:text-ink",
  FOCUS_RING,
);

// 36px tall · #000014 · radius 6px · padding 8px 16px · Inter 14/500
const DEMO_BUTTON_CLASS = cn(
  "inline-flex h-9 items-center justify-center rounded-[6px] bg-near-black px-4",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  FOCUS_RING,
);

const MOBILE_NAV_ITEM_CLASS = cn(
  "flex items-center rounded-[6px] px-3 py-2",
  "text-[16px] leading-[22.4px] font-medium text-ink",
  "transition-colors duration-150 hover:bg-surface",
  FOCUS_RING,
);

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function toggleMenu() {
    setIsMenuOpen((open) => !open);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      setIsMenuOpen(false);
    }
  }

  return (
    <div className="fixed inset-x-0 top-0 z-[9]" onKeyDown={handleKeyDown}>
      <header className="flex h-[68px] items-center justify-center bg-white">
        <div className="flex-1 px-6 lg:px-24 max-w-[1440px]">
          <div className="flex w-full items-center gap-4 py-4 lg:px-10">
            {/* Logo + nav */}
            <div className="flex flex-1 items-center gap-8">
              <a
                href="#"
                className={cn(
                  "flex items-center gap-1.5 rounded-[6px] text-ink",
                  FOCUS_RING,
                )}
              >
                <SaalyMark className="size-5" />
                <span className="font-heading text-[20px] leading-[24px] font-medium text-ink">
                  Saaly
                </span>
              </a>

              <nav className="hidden items-center gap-3 lg:flex">
                {NAV_ITEMS.map((item) => {
                  if (item.hasDropdown) {
                    return (
                      <button
                        key={item.label}
                        type="button"
                        className={NAV_ITEM_CLASS}
                      >
                        {item.label}
                        {/* 10px, not 12px: the live nav items measure 92.5px
                            (Product) and 110.5px (Resources), which only works
                            out with a 10px chevron. */}
                        <ChevronDown className="size-2.5" aria-hidden="true" />
                      </button>
                    );
                  }

                  return (
                    <a key={item.label} href="#" className={NAV_ITEM_CLASS}>
                      {item.label}
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Book a demo */}
            <div className="hidden w-[119px] gap-3 lg:flex">
              <a href="#" className={cn(DEMO_BUTTON_CLASS, "w-full")}>
                Book a demo
              </a>
            </div>

            <button
              type="button"
              onClick={toggleMenu}
              aria-expanded={isMenuOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-label="Toggle navigation menu"
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-[6px] text-ink",
                "transition-colors duration-150 hover:bg-surface lg:hidden",
                FOCUS_RING,
              )}
            >
              {isMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen ? (
        <div
          id={MOBILE_MENU_ID}
          className="border-b border-line bg-white px-6 pb-6 lg:hidden"
        >
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href="#"
                onClick={closeMenu}
                className={MOBILE_NAV_ITEM_CLASS}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href="#"
            onClick={closeMenu}
            className={cn(DEMO_BUTTON_CLASS, "mt-4 w-full")}
          >
            Book a demo
          </a>
        </div>
      ) : null}
    </div>
  );
}
