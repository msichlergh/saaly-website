"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  useCallback,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

import { SaalyMark } from "@/components/Logo";
import { cn } from "@/lib/utils";
import {
  cta,
  productMenu,
  resourcesMenu,
  routes,
  type MenuItem,
} from "@/lib/routes";

type MenuKey = "product" | "resources";

interface NavLinkEntry {
  label: string;
  href: string;
}

interface NavMenuEntry {
  label: string;
  key: MenuKey;
  items: readonly MenuItem[];
}

type NavEntry = NavLinkEntry | NavMenuEntry;

/** Narrows the union without a type assertion: only menu entries carry `items`. */
function isMenuEntry(entry: NavEntry): entry is NavMenuEntry {
  return "items" in entry;
}

const NAV_ENTRIES: readonly NavEntry[] = [
  { label: "Product", key: "product", items: productMenu },
  { label: "Pricing", href: routes.pricing },
  { label: "Resources", key: "resources", items: resourcesMenu },
  { label: "About", href: routes.about },
];

const MOBILE_MENU_ID = "site-header-mobile-menu";

/* Hover-intent grace. The panel is a DOM child of its trigger's wrapper, so the
   pointer never actually leaves the wrapper on the way down — this only covers
   the 8px visual gap and the odd diagonal overshoot. */
const HOVER_CLOSE_DELAY_MS = 120;

const MENU_ITEM_SELECTOR = '[role="menuitem"]';

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// padding 8px 12px · radius 6px · Inter 14/500 · line-height 19.6px · #515154
const NAV_ITEM_CLASS = cn(
  "flex items-center gap-1.5 rounded-[6px] px-3 py-2",
  "text-[14px] leading-[19.6px] font-medium text-muted-ink",
  "transition-colors duration-150 hover:text-ink",
  FOCUS_RING,
);

/* 10px, not 12px: the live nav items measure 92.5px (Product) and 110.5px
   (Resources), which only works out with a 10px chevron. */
const CHEVRON_CLASS = cn(
  "size-2.5 shrink-0",
  "transition-transform duration-150 motion-reduce:transition-none",
);

// 36px tall · #000014 · radius 6px · padding 8px 16px · Inter 14/500
const DEMO_BUTTON_CLASS = cn(
  "inline-flex h-9 items-center justify-center rounded-[6px] bg-near-black px-4",
  "text-[14px] leading-[19.6px] font-medium whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-near-black/90",
  FOCUS_RING,
);

/* The transparent bridge: `pt-2` is what the pointer travels through between
   the trigger and the panel, so the hover-intent timer is a backstop, not the
   mechanism. */
const PANEL_ANCHOR_CLASS = "absolute top-full left-0 z-10 pt-2";

/* The live panels only mount on interaction and the page's event loop was
   frozen during extraction, so none of this was measurable. Everything here is
   the site's own vocabulary: hairline border, 6px inner radius, `bg-surface`
   hover, and a shadow tinted with the ink token rather than a raw rgba(). */
const PANEL_CLASS = cn(
  "flex min-w-[320px] flex-col rounded-[8px] border border-line bg-white p-2",
  "shadow-[0_8px_24px_color-mix(in_oklab,var(--color-ink)_8%,transparent)]",
);

const PANEL_ITEM_CLASS = cn(
  "flex flex-col gap-0.5 rounded-[6px] p-3",
  "transition-colors duration-150 hover:bg-surface",
  FOCUS_RING,
);

const PANEL_ITEM_LABEL_CLASS =
  "text-[14px] leading-[19.6px] font-medium text-ink";

const PANEL_ITEM_DESCRIPTION_CLASS =
  "text-[12px] leading-[18px] font-normal text-muted-ink";

const MOBILE_NAV_ITEM_CLASS = cn(
  "flex items-center rounded-[6px] px-3 py-2",
  "text-[16px] leading-[22.4px] font-medium text-ink",
  "transition-colors duration-150 hover:bg-surface",
  FOCUS_RING,
);

const MOBILE_GROUP_BUTTON_CLASS = cn(
  MOBILE_NAV_ITEM_CLASS,
  "w-full cursor-pointer justify-between gap-3",
);

/* Indented one step past the group label; the 24px inset lines the sub-items up
   with the group's text rather than its box. */
const MOBILE_SUB_LIST_CLASS = "flex flex-col pl-6";

const MOBILE_SUB_ITEM_CLASS = cn(
  "flex items-center rounded-[6px] px-3 py-2",
  "text-[14px] leading-[19.6px] font-medium text-muted-ink",
  "transition-colors duration-150 hover:bg-surface hover:text-ink",
  FOCUS_RING,
);

/**
 * Moves roving focus inside an open panel. `resolveIndex` receives the index of
 * the currently focused item (-1 when focus is elsewhere) and the item count,
 * and returns the index to focus.
 */
function focusMenuItem(
  container: HTMLElement | null,
  resolveIndex: (current: number, total: number) => number,
) {
  if (container === null) return;

  const items = Array.from(container.querySelectorAll(MENU_ITEM_SELECTOR));
  if (items.length === 0) return;

  const current = items.findIndex((item) => item === document.activeElement);
  const next = items[resolveIndex(current, items.length)];
  if (next instanceof HTMLElement) {
    next.focus();
  }
}

interface NavDropdownProps {
  entry: NavMenuEntry;
  isOpen: boolean;
  onToggle: (key: MenuKey) => void;
  onHoverStart: (key: MenuKey) => void;
  onHoverEnd: () => void;
  /** Stable across renders — the panel's ref callback closes over it. */
  onClose: () => void;
}

function NavDropdown({
  entry,
  isOpen,
  onToggle,
  onHoverStart,
  onHoverEnd,
  onClose,
}: NavDropdownProps) {
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /* Set when the keyboard opens the panel, read once by the panel's ref
     callback on mount. Lets ArrowDown/ArrowUp land on an item that does not
     exist yet at keydown time, without an effect. */
  const pendingFocusRef = useRef<"first" | "last" | null>(null);

  /* Memoised for correctness, not speed: a fresh identity would make React
     detach the ref — and with it the document listener — on every render. */
  const bindPanel = useCallback(
    (node: HTMLDivElement | null) => {
      if (node === null) return;

      const pendingFocus = pendingFocusRef.current;
      pendingFocusRef.current = null;
      if (pendingFocus !== null) {
        focusMenuItem(node, (_current, total) =>
          pendingFocus === "first" ? 0 : total - 1,
        );
      }

      function handleOutsidePointerDown(event: PointerEvent) {
        const { target } = event;
        if (target instanceof Node && wrapperRef.current?.contains(target)) {
          return;
        }
        onClose();
      }

      document.addEventListener("pointerdown", handleOutsidePointerDown);
      return () => {
        document.removeEventListener("pointerdown", handleOutsidePointerDown);
      };
    },
    [onClose],
  );

  function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    /* Touch and pen taps also emit enter/leave; only a real mouse gets
       hover-intent, so a tap stays a plain toggle. */
    if (event.pointerType !== "mouse") return;
    onHoverStart(entry.key);
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    onHoverEnd();
  }

  /** Tab (or any focus move) out of the trigger-plus-panel subtree closes it. */
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    onClose();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Escape") {
      onClose();
      return;
    }

    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();

    const edge = event.key === "ArrowDown" ? "first" : "last";

    if (isOpen) {
      focusMenuItem(wrapperRef.current, (_current, total) =>
        edge === "first" ? 0 : total - 1,
      );
      return;
    }

    pendingFocusRef.current = edge;
    onToggle(entry.key);
  }

  function handlePanelKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      triggerRef.current?.focus();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusMenuItem(
        event.currentTarget,
        (current, total) => (current + 1) % total,
      );
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      focusMenuItem(
        event.currentTarget,
        (current, total) => (current - 1 + total) % total,
      );
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      focusMenuItem(event.currentTarget, () => 0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      focusMenuItem(event.currentTarget, (_current, total) => total - 1);
    }
  }

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onBlur={handleBlur}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => onToggle(entry.key)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(NAV_ITEM_CLASS, "cursor-pointer", isOpen && "text-ink")}
      >
        {entry.label}
        <ChevronDown
          aria-hidden="true"
          className={cn(CHEVRON_CLASS, isOpen && "rotate-180")}
        />
      </button>

      {isOpen ? (
        <div className={PANEL_ANCHOR_CLASS}>
          <div
            ref={bindPanel}
            id={panelId}
            role="menu"
            aria-label={entry.label}
            onKeyDown={handlePanelKeyDown}
            className={PANEL_CLASS}
          >
            {entry.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                tabIndex={-1}
                onClick={onClose}
                className={PANEL_ITEM_CLASS}
              >
                <span className={PANEL_ITEM_LABEL_CLASS}>{item.label}</span>
                <span className={PANEL_ITEM_DESCRIPTION_CLASS}>
                  {item.description}
                </span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

interface MobileNavEntryProps {
  entry: NavEntry;
  expandedKey: MenuKey | null;
  onToggleGroup: (key: MenuKey) => void;
  onNavigate: () => void;
}

function MobileNavEntry({
  entry,
  expandedKey,
  onToggleGroup,
  onNavigate,
}: MobileNavEntryProps) {
  if (!isMenuEntry(entry)) {
    return (
      <li>
        <Link
          href={entry.href}
          onClick={onNavigate}
          className={MOBILE_NAV_ITEM_CLASS}
        >
          {entry.label}
        </Link>
      </li>
    );
  }

  const isExpanded = expandedKey === entry.key;
  const groupId = `${MOBILE_MENU_ID}-${entry.key}`;

  return (
    <li>
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={groupId}
        onClick={() => onToggleGroup(entry.key)}
        className={MOBILE_GROUP_BUTTON_CLASS}
      >
        {entry.label}
        <ChevronDown
          aria-hidden="true"
          className={cn(CHEVRON_CLASS, "size-4", isExpanded && "rotate-180")}
        />
      </button>

      {isExpanded ? (
        <ul id={groupId} className={MOBILE_SUB_LIST_CLASS}>
          {entry.items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={MOBILE_SUB_ITEM_CLASS}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export function SiteHeader() {
  const pathname = usePathname();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileKey, setExpandedMobileKey] = useState<MenuKey | null>(
    null,
  );
  const [openMenuKey, setOpenMenuKey] = useState<MenuKey | null>(null);
  const [lastPathname, setLastPathname] = useState(pathname);

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Adjusting state during render is React's documented replacement for an
     effect that reacts to a changed input — navigating anywhere closes every
     panel, including navigations this header did not initiate. */
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpenMenuKey(null);
    setIsMobileMenuOpen(false);
    setExpandedMobileKey(null);
  }

  function cancelScheduledClose() {
    if (closeTimerRef.current === null) return;
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }

  /* Stable identity: `NavDropdown` closes over this inside the ref callback
     that owns the outside-click listener. */
  const closeMenus = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenuKey(null);
  }, []);

  function toggleMenu(key: MenuKey) {
    cancelScheduledClose();
    setOpenMenuKey((current) => (current === key ? null : key));
  }

  function openMenuOnHover(key: MenuKey) {
    cancelScheduledClose();
    setOpenMenuKey(key);
  }

  function scheduleCloseOnHoverEnd() {
    cancelScheduledClose();
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      setOpenMenuKey(null);
    }, HOVER_CLOSE_DELAY_MS);
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
    setExpandedMobileKey(null);
  }

  function toggleMobileMenu() {
    setIsMobileMenuOpen((open) => !open);
    setExpandedMobileKey(null);
  }

  function toggleMobileGroup(key: MenuKey) {
    setExpandedMobileKey((current) => (current === key ? null : key));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  }

  return (
    <div className="fixed inset-x-0 top-0 z-[9]" onKeyDown={handleKeyDown}>
      <header className="flex h-[68px] items-center justify-center bg-white">
        <div className="flex-1 px-6 lg:px-24 max-w-[1440px]">
          <div className="flex w-full items-center gap-4 py-4 lg:px-10">
            {/* Logo + nav */}
            <div className="flex flex-1 items-center gap-8">
              <Link
                href={routes.home}
                className={cn(
                  "flex items-center gap-1.5 rounded-[6px] text-ink",
                  FOCUS_RING,
                )}
              >
                <SaalyMark className="size-5" />
                <span className="font-heading text-[20px] leading-[24px] font-medium text-ink">
                  Saaly
                </span>
              </Link>

              <nav className="hidden items-center gap-3 lg:flex">
                {NAV_ENTRIES.map((entry) => {
                  if (isMenuEntry(entry)) {
                    return (
                      <NavDropdown
                        key={entry.label}
                        entry={entry}
                        isOpen={openMenuKey === entry.key}
                        onToggle={toggleMenu}
                        onHoverStart={openMenuOnHover}
                        onHoverEnd={scheduleCloseOnHoverEnd}
                        onClose={closeMenus}
                      />
                    );
                  }

                  return (
                    <Link
                      key={entry.label}
                      href={entry.href}
                      className={NAV_ITEM_CLASS}
                    >
                      {entry.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Book a demo */}
            <div className="hidden w-[119px] gap-3 lg:flex">
              <Link
                href={cta.bookDemo}
                className={cn(DEMO_BUTTON_CLASS, "w-full")}
              >
                Book a demo
              </Link>
            </div>

            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-controls={MOBILE_MENU_ID}
              aria-label="Toggle navigation menu"
              className={cn(
                "inline-flex size-9 items-center justify-center rounded-[6px] text-ink",
                "transition-colors duration-150 hover:bg-surface lg:hidden",
                FOCUS_RING,
              )}
            >
              {isMobileMenuOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen ? (
        <div
          id={MOBILE_MENU_ID}
          className="border-b border-line bg-white px-6 pb-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ENTRIES.map((entry) => (
              <MobileNavEntry
                key={entry.label}
                entry={entry}
                expandedKey={expandedMobileKey}
                onToggleGroup={toggleMobileGroup}
                onNavigate={closeMobileMenu}
              />
            ))}
          </ul>
          <Link
            href={cta.bookDemo}
            onClick={closeMobileMenu}
            className={cn(DEMO_BUTTON_CLASS, "mt-4 w-full")}
          >
            Book a demo
          </Link>
        </div>
      ) : null}
    </div>
  );
}
