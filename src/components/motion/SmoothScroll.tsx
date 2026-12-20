"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { gsap, HEADER_OFFSET, MOTION_OK, ScrollTrigger, setLenis } from "@/lib/motion";

/**
 * Smooth scrolling (Lenis), driven by GSAP's clock so scroll-linked effects move in step with it.
 * With Reduce Motion on, nothing is set up and the page scrolls natively.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia(MOTION_OK).matches) return;

    const lenis = new Lenis({ lerp: 0.11, autoRaf: false, anchors: { offset: -HEADER_OFFSET }, stopInertiaOnNavigate: true });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Sections that stream in, images and route changes all change the page height:
    // recompute where each scroll effect starts and ends.
    let timer = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
    });
    ro.observe(document.body);

    return () => {
      ro.disconnect();
      clearTimeout(timer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}
