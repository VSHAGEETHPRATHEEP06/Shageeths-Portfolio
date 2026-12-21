"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { cards } from "@/content/media";
import { projects, type Project } from "@/content/site";
import { CardImage } from "./Frames";
import { ArrowUpRight } from "./icons";
import { cn } from "./ui";

/** One project's picture, filling its card. */
function Card({ project, variant }: { project: Project; variant: "tall" | "wide" }) {
  const c = cards[project.slug];
  if (!c) return null;
  return <CardImage shot={c[variant]} sizes={variant === "tall" ? "260px" : "(min-width: 768px) 90vw, 100vw"} />;
}

const WIDE = "(min-width: 1280px)";
const subscribeWide = (onChange: () => void) => {
  const mq = matchMedia(WIDE);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

/**
 * true from 1280px, false below, null on the server and during hydration. Each card is rendered
 * only where it shows: a card hidden with display:none still loads its images at zero height.
 */
function useWide(): boolean | null {
  return useSyncExternalStore(
    subscribeWide,
    () => matchMedia(WIDE).matches,
    () => null,
  );
}

/** Every project's card stacked in one place; the active one fades in. Keeps them all loaded, so switching is instant. */
function CardStack({ active, variant }: { active: number; variant: "tall" | "wide" }) {
  return projects.map((proj, i) => (
    <div
      key={proj.slug}
      aria-hidden={i !== active}
      className={cn(
        "absolute inset-0 transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
        i === active ? "scale-100 opacity-100" : "scale-[1.06] opacity-0",
      )}
    >
      <Card project={proj} variant={variant} />
    </div>
  ));
}

/** Below the pinned card on narrow screens, the row whose top has passed this many pixels below it is the active one. */
const READ_GAP = 56;

/**
 * The project list, with a preview card that stays pinned while the list scrolls past it.
 * 1280px and up: the tilted card is pinned at the middle of the screen, in the free space between
 * the longest title ("Hindu College LMS") and the earliest label (TRACES): about 243px at 1280px and
 * 403px from 1440px, so the card is smaller below 1440px. The row behind the card's centre is the
 * active one. Narrower: the card is pinned under the header and the row just below it is active.
 * Either way the last project gets its turn before the card lets go.
 */
export function WorkList() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const p = projects[active];
  const wide = useWide();

  // The active project follows the scroll position, read from where the pinned card is on screen.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const list = listRef.current;
      const card = cardRef.current;
      if (!list || !card) return;
      const r = card.getBoundingClientRect();
      const line = wide ? r.top + r.height / 2 : r.bottom + READ_GAP;
      let next = 0;
      for (let i = 0; i < list.children.length; i++) {
        if (list.children[i].getBoundingClientRect().top <= line) next = i;
      }
      setActive(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [wide]);

  // Previous behaviour, kept for reference (replaced by the pinned card):
  // - below 1280px the card above the list cycled through the projects every 3.2s until a row was touched;
  // - from 1280px the card followed the row under the pointer or keyboard focus.
  //
  // const [cardTop, setCardTop] = useState(170);
  // const touched = useRef(false);
  // useEffect(() => {
  //   if (!matchMedia("(max-width: 1279px) and (prefers-reduced-motion: no-preference)").matches) return;
  //   const id = window.setInterval(() => {
  //     if (!touched.current) setActive((a) => (a + 1) % projects.length);
  //   }, 3200);
  //   return () => window.clearInterval(id);
  // }, []);
  // const focusRow = (i: number, row: HTMLElement) => {
  //   touched.current = true;
  //   setActive(i);
  //   const list = listRef.current;
  //   const box = list?.parentElement;
  //   if (!list || !box) return;
  //   const rowMid = row.getBoundingClientRect().top + row.offsetHeight / 2 - box.getBoundingClientRect().top;
  //   const listTop = list.getBoundingClientRect().top - box.getBoundingClientRect().top;
  //   setCardTop(Math.min(Math.max(rowMid, listTop + 170), listTop + list.offsetHeight - 170));
  // };
  // On each row's <Link>: onPointerEnter={(e) => focusRow(i, e.currentTarget)} onFocus={(e) => focusRow(i, e.currentTarget)}
  // The floating card, after the <ol>:
  // {wide && (
  //   <div className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 max-xl:hidden"
  //     style={{ top: cardTop, left: "54%", transition: "top 0.55s cubic-bezier(0.2,0.7,0.2,1)" }} aria-hidden>
  //     ...same card markup as the pinned one below...
  //   </div>
  // )}

  return (
    <div className="flex flex-col xl:gap-0">
      {/* below 1280px: the card pinned under the header (also in the server HTML, so phones get it on first paint) */}
      {wide !== true && (
        <div ref={cardRef} className="sticky top-[81px] z-20 bg-bg pt-2 pb-6 md:top-[86px] md:pb-8 xl:hidden">
          <Link href={`/work/${p.slug}`} className="relative block px-5 md:px-10" aria-label={`View ${p.title}`} data-reveal="scale" suppressHydrationWarning>
            <div className="relative h-[clamp(190px,30svh,300px)] overflow-hidden rounded-[24px] border border-line bg-[#111] md:h-[clamp(240px,36svh,380px)] md:rounded-[28px]">
              <CardStack active={active} variant="wide" />
            </div>
            <span className="absolute right-8 bottom-4 flex size-[76px] items-center justify-center gap-1 rounded-full bg-accent text-[15px] font-semibold text-on-accent md:right-16 md:size-24 md:text-[17px]">
              View <ArrowUpRight size={14} strokeWidth={2.4} />
            </span>
          </Link>
          {/* rows fade out as they slide under the card */}
          <span className="pointer-events-none absolute inset-x-0 top-full h-8 bg-gradient-to-b from-bg to-transparent" aria-hidden />
        </div>
      )}

      <div className="relative">
        <ol ref={listRef} className="border-t border-line max-lg:mx-5 max-md:mx-5 md:max-lg:mx-10">
          {projects.map((proj, i) => {
            const on = i === active;
            return (
              <li key={proj.slug} className="border-b border-line" data-reveal suppressHydrationWarning style={{ "--d": `${i * 70}ms` } as CSSProperties}>
                <Link
                  href={`/work/${proj.slug}`}
                  className={cn(
                    "group grid items-center gap-x-4 py-5 transition-colors duration-300 lg:grid-cols-[80px_minmax(0,1fr)_auto_44px] lg:px-10 lg:py-6",
                    "max-lg:grid-cols-[minmax(0,1fr)_auto] max-lg:gap-y-2",
                    on && "lg:bg-surface-2",
                  )}
                >
                  <span className={cn("font-mono text-[13px] tracking-[0.08em] max-lg:order-1", on ? "text-accent" : "text-fg-3")}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={cn(
                      "text-[clamp(34px,11.5vw,46px)] leading-[1.05] font-bold tracking-[-0.045em] transition-colors duration-300 max-lg:order-3 max-lg:col-span-2 md:text-[60px] lg:text-[52px]",
                      on ? "text-fg" : "text-fg-dim group-hover:text-fg-2",
                    )}
                  >
                    {proj.title}
                  </span>
                  <span className={cn("label text-right text-[11px] max-lg:order-2 lg:text-[10px]", on ? "text-fg" : "text-fg-3")}>
                    <span className="md:hidden">{proj.short}</span>
                    <span className="max-md:hidden">{proj.category}</span>
                  </span>
                  <span
                    className={cn(
                      "flex size-11 items-center justify-center rounded-full border transition-colors duration-300 max-lg:hidden",
                      on ? "border-accent bg-accent text-on-accent" : "border-line-strong text-fg-2",
                    )}
                    aria-hidden
                  >
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>

        {/* 1280px and up: the card pinned at the middle of the screen while the rows scroll behind it.
            The track reaches past the list by half a card less half a row, so the card's centre can
            sit on the first row at the start and on the last row at the end. */}
        {wide && (
          <div
            className="pointer-events-none absolute -top-[76px] -bottom-[76px] left-[54%] z-10 max-xl:hidden min-[1440px]:-top-[108px] min-[1440px]:-bottom-[108px]"
            aria-hidden
          >
            <div ref={cardRef} className="sticky top-[calc(50svh-84px)] -translate-x-1/2 min-[1440px]:top-[calc(50svh-116px)]">
              <div className="relative -rotate-6">
                <div className="relative h-[256px] w-[200px] overflow-hidden rounded-[24px] border border-line bg-[#131313] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)] min-[1440px]:h-[320px] min-[1440px]:w-[250px] min-[1440px]:rounded-[28px]">
                  <CardStack active={active} variant="tall" />
                </div>
                <span className="absolute right-3 bottom-4 flex size-[64px] rotate-6 items-center justify-center gap-1 rounded-full bg-accent text-[13px] font-semibold text-on-accent min-[1440px]:-right-10 min-[1440px]:bottom-6 min-[1440px]:size-[78px] min-[1440px]:text-[15px]">
                  View <ArrowUpRight size={13} strokeWidth={2.4} />
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
