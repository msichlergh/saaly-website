"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * saaly.framer.ai runs Lenis (v1.3.x) on the root element — the page carries the
 * `lenis lenis-autoToggle` classes and pulls in lenis.css. Without it the page
 * scrolls noticeably "harder" than the original.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ autoRaf: true, autoToggle: true });
    return () => lenis.destroy();
  }, []);

  return null;
}
