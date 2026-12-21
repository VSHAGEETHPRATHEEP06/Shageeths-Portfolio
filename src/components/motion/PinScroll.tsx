"use client";

import { useRef, type ReactNode } from "react";
import { gsap, HEADER_OFFSET, MOTION_OK, useGSAP } from "@/lib/motion";
import { cn } from "../ui";

/**
 * Holds its frames still once they are fully on screen, and turns the next stretch of scrolling
 * into scrolling inside them: each [data-pin-page] moves from its top to its bottom within its
 * window (the element around it), all finishing together. Then the page moves on.
 * [data-pin-drift] elements rise a little over the same stretch, for depth. Anything inside still
 * waiting for its reveal is shown when the pin starts, since part of the block may sit low on screen.
 * With Reduce Motion nothing is pinned and each window shows the top of its page.
 *
 * The pin is wrapped in a plain block on purpose: inside a flex container GSAP adds no spacing
 * after a pin by default, and the next section would scroll up over the held frames.
 */
export function PinScroll({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const el = root.current;
        if (!el) return;
        const pages = [...el.querySelectorAll<HTMLElement>("[data-pin-page]")];
        const travel = (p: HTMLElement) => Math.max(0, p.offsetHeight - (p.parentElement?.clientHeight ?? p.offsetHeight));
        // Roughly 1px of page scroll moves the screens 1.6px; never shorter than a screen or longer than 2.5.
        const distance = () => {
          const longest = Math.max(0, ...pages.map(travel));
          return Math.round(Math.min(Math.max(longest * 0.6, innerHeight * 0.9), innerHeight * 2.5));
        };
        // Pin when the whole block is in view below the header; if it is taller than that, pin at the top.
        const start = () => {
          const room = innerHeight - HEADER_OFFSET;
          return el.offsetHeight > room - 24 ? `top top+=${HEADER_OFFSET + 12}` : `center ${HEADER_OFFSET + room / 2}px`;
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start,
            end: () => `+=${distance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.4,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true,
            onEnter: () => el.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])").forEach((n) => (n.dataset.shown = "")),
          },
        });
        pages.forEach((p) => tl.to(p, { y: () => -travel(p), duration: 1 }, 0));
        el.querySelectorAll("[data-pin-drift]").forEach((d) => tl.fromTo(d, { y: 0 }, { y: -40, duration: 1 }, 0));
      });
    },
    { scope: root },
  );

  return (
    <div>
      <div ref={root} className={cn("relative", className)}>
        {children}
      </div>
    </div>
  );
}
