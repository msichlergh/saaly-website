"use client";

import { useRevealOnScroll } from "@/hooks/useRevealOnScroll";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Saaly fades every below-the-fold section up as it enters the viewport
 * (opacity 0 -> 1, translateY(10px) -> 0). The sections themselves are server
 * components, so this thin client wrapper carries the observer for them.
 */
export function Reveal({ children, className }: RevealProps) {
  const ref = useRevealOnScroll<HTMLDivElement>();

  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}
