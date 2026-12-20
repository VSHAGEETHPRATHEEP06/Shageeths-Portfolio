"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";

type Out = { x?: number | string; y?: number | string; opacity?: number; scale?: number; rotate?: number };

/**
 * Moves its content with the scroll.
 * - `y`: while the element crosses the screen it travels from +y to -y pixels, so it seems nearer
 *   (positive) or further away (negative) than the page.
 * - `out`: as the element (or its section) scrolls off the top, it moves to these values.
 */
export function Parallax({
  children,
  className,
  style,
  y = 0,
  out,
  by = "self",
  as: Tag = "div",
}: {
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  y?: number;
  out?: Out;
  by?: "self" | "section";
  as?: "div" | "span";
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const trigger = by === "section" ? (el.closest("section") ?? el) : el;
      gsap.matchMedia().add(MOTION_OK, () => {
        if (out) {
          gsap.to(el, { ...out, ease: "none", scrollTrigger: { trigger, start: "top top", end: "bottom top", scrub: true } });
        } else if (y) {
          gsap.fromTo(el, { y }, { y: -y, ease: "none", scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: true } });
        }
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} className={className} style={style}>
      {children}
    </Tag>
  );
}
