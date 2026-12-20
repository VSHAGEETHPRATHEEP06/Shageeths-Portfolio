"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/motion";

/**
 * The marquee's moving strip. It runs as a CSS loop until JavaScript takes over; then it speeds up
 * and leans with the scroll, follows the scroll direction, and slows to a stop under the pointer.
 */
export function MarqueeTrack({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        el.style.animation = "none";
        const loop = gsap.to(el, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
        loop.totalTime(loop.duration() * 500); // far from 0, so it can also run backwards
        let velocity = 0;
        let direction = 1;
        let hover = 1;
        let hoverTarget = 1;
        const st = ScrollTrigger.create({
          onUpdate: (self) => {
            velocity = self.getVelocity();
            if (self.direction) direction = self.direction;
          },
        });
        const strip = el.parentElement;
        const enter = () => (hoverTarget = 0);
        const leave = () => (hoverTarget = 1);
        strip?.addEventListener("pointerenter", enter);
        strip?.addEventListener("pointerleave", leave);
        const tick = () => {
          velocity *= 0.92;
          hover += (hoverTarget - hover) * 0.08;
          const boost = Math.min(Math.abs(velocity) / 280, 5);
          loop.timeScale(direction * (1 + boost) * hover);
          gsap.set(el, { skewX: gsap.utils.clamp(-7, 7, -velocity / 380) });
        };
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          st.kill();
          strip?.removeEventListener("pointerenter", enter);
          strip?.removeEventListener("pointerleave", leave);
          el.style.animation = "";
        };
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className} aria-hidden>
      {children}
    </div>
  );
}
