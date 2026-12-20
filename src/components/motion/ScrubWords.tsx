"use client";

import { Fragment, useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

/** A headline whose words light up one by one as it scrolls through the screen. */
export function ScrubWords({ parts, className }: { parts: { text: string; className?: string }[]; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const words = ref.current?.querySelectorAll(".scrub-word");
        if (!words?.length) return;
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 88%", end: "bottom 42%", scrub: true } },
        );
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {parts.map((p, pi) => (
        <span key={pi} className={p.className}>
          {p.text.split(" ").map((w, wi, all) => (
            <Fragment key={wi}>
              <span className="scrub-word">{w}</span>
              {(wi < all.length - 1 || pi < parts.length - 1) && " "}
            </Fragment>
          ))}
        </span>
      ))}
    </span>
  );
}
