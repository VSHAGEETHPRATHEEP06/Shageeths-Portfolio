"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { brand } from "@/content/brand";
import { experience } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/motion";
import { Chevron } from "./icons";
import { cn, SectionHead } from "./ui";

const TYPE_COLOR: Record<string, string> = {
  feat: "text-accent",
  research: "text-[#c084fc]",
  merge: "text-fg-2",
  init: "text-fg-3",
};

/** Experience as a git log: each role is a commit that opens to show what shipped. */
export function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  const list = useRef<HTMLOListElement>(null);

  // An accent line draws down the main lane of the graph as the log scrolls past.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          ".exp-line",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top 75%", end: "bottom 55%", scrub: true } },
        );
      });
    },
    { scope: list },
  );

  return (
    <section id="experience" aria-labelledby="experience-title" className="flex flex-col gap-10 px-5 md:gap-14 md:px-10">
      <SectionHead num="04" id="experience" title="Experience" meta="git log --graph --oneline" />

      <div className="md:pl-20" data-reveal suppressHydrationWarning>
        <p className="mb-4 font-mono text-[12px] text-fg-3">
          <span className="text-accent">$</span> git log --graph --oneline
        </p>
        <ol ref={list} className="relative border-t border-line">
          <span className="exp-line pointer-events-none absolute top-0 bottom-12 left-[7px] z-10 w-px origin-top bg-accent/70" aria-hidden />
          {experience.map((c, i) => {
            const isOpen = open === i;
            const last = i === experience.length - 1;
            return (
              <li key={c.hash} className="seq border-b border-line" style={{ ["--k" as string]: i }}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group grid w-full grid-cols-[34px_minmax(0,1fr)_auto] items-start gap-x-3 py-5 text-left md:grid-cols-[34px_84px_minmax(0,1fr)_auto_20px] md:items-center md:py-6"
                >
                  {/* graph: two lanes, a dot on this commit's lane */}
                  <span className="relative h-full min-h-6 self-stretch" aria-hidden>
                    <span className={cn("absolute top-0 left-[7px] w-px bg-line-strong", last ? "h-1/2" : "-bottom-6 md:-bottom-7")} />
                    {c.lane === 1 && <span className="absolute -top-6 -bottom-6 left-[23px] w-px bg-line-strong md:-top-7 md:-bottom-7" />}
                    <span
                      className={cn(
                        "absolute top-1/2 size-[11px] -translate-y-1/2 rounded-full border-2 border-bg",
                        c.lane === 1 ? "left-[18px]" : "left-[2px]",
                        c.head ? "bg-accent" : c.type === "research" ? "bg-[#c084fc]" : "bg-fg-2",
                      )}
                    />
                  </span>
                  <span className="font-mono text-[12px] text-fg-3 max-md:hidden">{c.hash}</span>
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className={cn("font-mono text-[12px]", TYPE_COLOR[c.type])}>{c.type}:</span>
                      <span className="text-[19px] leading-tight font-semibold tracking-[-0.02em] md:text-[22px]">{c.title}</span>
                      {c.head && <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[10px] text-on-accent">HEAD → main</span>}
                    </span>
                    <span className="flex items-center gap-2 text-[14px] text-fg-2">
                      {c.logo && <Image src={brand[c.logo].mark} alt="" width={32} height={16} className="h-4 w-auto" />}
                      {c.where}
                    </span>
                    <span className="label mt-1 text-[10px] text-fg-3 md:hidden">{c.when}</span>
                  </span>
                  <span className="label text-[10px] whitespace-nowrap text-fg-3 max-md:hidden">{c.when}</span>
                  <Chevron size={16} className={cn("text-fg-3 transition-transform duration-300 max-md:mt-1.5", isOpen && "rotate-90 text-accent")} />
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <ul className="overflow-hidden pl-[46px] md:pl-[134px]">
                    {c.details.map((d) => (
                      <li key={d} className="relative max-w-[78ch] pb-3 pl-5 text-[15px] leading-6 text-fg-2 last:pb-6 before:absolute before:top-[11px] before:left-0 before:size-1 before:rounded-full before:bg-accent">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 font-mono text-[11px] text-fg-3">Tap a commit to see what shipped.</p>
      </div>
    </section>
  );
}
