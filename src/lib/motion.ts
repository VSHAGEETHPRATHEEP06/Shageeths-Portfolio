"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, useGSAP);

let lenis: Lenis | null = null;

/** The page's smooth-scroll instance, or null when Reduce Motion is on and the page scrolls natively. */
export const getLenis = () => lenis;
export const setLenis = (l: Lenis | null) => {
  lenis = l;
};

/** Scroll-linked effects run only when this matches, so Reduce Motion turns them all off. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Height of the fixed header, kept clear when scrolling to a section. */
export const HEADER_OFFSET = 88;

export { gsap, ScrollTrigger, useGSAP };
