"use client";

import { useEffect, useRef } from "react";

/**
 * Saaly fades every below-the-fold block up as it enters the viewport
 * (opacity 0 -> 1, translateY(10px) -> 0). Attach the returned ref to an
 * element that already carries the `reveal` class; this adds `is-visible`
 * once and then stops observing.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(
  options?: { threshold?: number; rootMargin?: string },
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Never leave content invisible if IO is unavailable.
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: options?.threshold ?? 0.15,
        rootMargin: options?.rootMargin ?? "0px 0px -10% 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options?.threshold, options?.rootMargin]);

  return ref;
}
