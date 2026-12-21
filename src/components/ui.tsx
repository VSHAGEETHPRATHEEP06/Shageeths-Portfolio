import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Chars } from "./motion/Chars";
import { Parallax } from "./motion/Parallax";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

/**
 * "(02)  Selected work ........ 7 PROJECTS". Behind it, the section's number, huge and faint,
 * drifts slower than the page; the heading itself lags a little behind the content under it.
 */
export function SectionHead({
  num,
  id,
  title,
  meta,
  eyebrow,
}: {
  num: string;
  id: string;
  title?: ReactNode;
  meta?: ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="relative">
      <Parallax y={-120} className="pointer-events-none absolute -top-14 right-0 -z-10 select-none md:-top-24">
        <span aria-hidden className="display text-ghost block text-[38vw] leading-none md:text-[26vw] xl:text-[300px]">
          {num}
        </span>
      </Parallax>
      <Parallax y={-24}>
        <div className="grid grid-cols-[80px_minmax(0,1fr)_auto] items-baseline max-md:grid-cols-1 max-md:gap-y-3" data-reveal suppressHydrationWarning>
          <span className="font-mono text-[11px] tracking-[0.12em] text-accent md:text-[12px]">({num})</span>
          <div className="flex flex-col gap-4">
            {eyebrow && <span className="label text-fg-3">{eyebrow}</span>}
            {title && (
              <h2 id={`${id}-title`} className="text-[44px] leading-[0.95] font-bold tracking-[-0.045em] md:text-[56px]">
                {typeof title === "string" ? <Chars text={title} /> : title}
              </h2>
            )}
          </div>
          {meta && <span className="label text-fg-3 max-md:hidden">{meta}</span>}
        </div>
      </Parallax>
    </div>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 rounded-full border border-line-strong bg-surface px-5 py-3", className)}>
      {children}
    </span>
  );
}

export function LiveDot({ className }: { className?: string }) {
  return <span className={cn("size-2 shrink-0 animate-pulse-dot rounded-full bg-accent", className)} aria-hidden />;
}

export function Tag({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={cn("rounded-full border border-line px-3 py-1 font-mono text-[11px] text-fg-2", className)} style={style}>
      {children}
    </span>
  );
}

/** Big "next section" link at the foot of the stand-alone section pages. */
export function NextLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group mx-5 flex items-center justify-between border-t border-line py-8 md:mx-10" data-reveal suppressHydrationWarning>
      <span className="label text-[10px] text-fg-3">Next</span>
      <span className="flex items-center gap-4 text-[32px] font-bold tracking-[-0.04em] text-fg-dim transition-colors group-hover:text-fg md:text-[44px]">
        <span>
          <Chars text={label} step={28} />
        </span>
        <span className="text-accent transition-transform duration-300 group-hover:translate-x-2">→</span>
      </span>
    </Link>
  );
}
