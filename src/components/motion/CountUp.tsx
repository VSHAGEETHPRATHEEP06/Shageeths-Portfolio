"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

/**
 * A figure such as "0.776", "450+" or "99.8%" that counts up from zero the first time it scrolls
 * into view. The real value is in the HTML; if it is already on screen when the page loads, it is left alone.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
      if (!el || !m) return;
      const [, pre, num, post] = m;
      const target = parseFloat(num.replace(/,/g, ""));
      const decimals = (num.split(".")[1] ?? "").length;
      const format = (v: number) =>
        pre + v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + post;

      gsap.matchMedia().add(MOTION_OK, () => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        const o = { v: 0 };
        el.textContent = format(0);
        gsap.to(o, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          onUpdate: () => {
            el.textContent = format(o.v);
          },
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
        return () => {
          el.textContent = value;
        };
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
