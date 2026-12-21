"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import { cn } from "../ui";

/**
 * A window onto a tall screenshot: as the window scrolls up the screen, the page inside it
 * scrolls too, from its top to its bottom. With Reduce Motion it doesn't move; the window scrolls by hand.
 */
export function ScrollShot({ children, className }: { children: ReactNode; className?: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const f = frame.current;
        const i = inner.current;
        if (!f || !i) return;
        gsap.to(i, {
          y: () => -Math.max(0, i.offsetHeight - f.clientHeight),
          ease: "none",
          scrollTrigger: { trigger: f, start: "top 85%", end: "bottom 15%", scrub: 0.3, invalidateOnRefresh: true },
        });
      });
    },
    { scope: frame },
  );

  return (
    <div ref={frame} className={cn("relative overflow-hidden motion-reduce:overflow-y-auto", className)}>
      <div ref={inner} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
