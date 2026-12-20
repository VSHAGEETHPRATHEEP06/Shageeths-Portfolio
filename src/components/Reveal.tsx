"use client";

import { useEffect } from "react";

/**
 * Fades [data-reveal] blocks in as they scroll into view. Without JS everything stays visible.
 * It also watches the DOM, so blocks that stream in later (or arrive with a navigation) are picked up.
 * That can mark a block before React hydrates it, so every [data-reveal] element also sets
 * suppressHydrationWarning to accept the extra data-shown attribute.
 */
export function Reveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.shown = "";
            io.unobserve(e.target);
          }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const scan = (root: ParentNode) => root.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])").forEach((el) => io.observe(el));
    scan(document);
    const mo = new MutationObserver((records) => {
      for (const r of records)
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-reveal]:not([data-shown])")) io.observe(n);
          scan(n);
        });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, []);
  return null;
}
