import Image from "next/image";
import type { ReactNode } from "react";
import type { CardShot } from "@/content/media";
import { cn } from "./ui";

/** A dark browser window with traffic lights and an address bar. */
export function BrowserFrame({ url, children, className }: { url: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[14px] border border-line-strong bg-[#0c0c0c] shadow-float md:rounded-[18px]", className)}>
      <div className="flex items-center gap-3 border-b border-line px-3 py-2.5 md:px-4 md:py-3">
        <span className="flex shrink-0 gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-[#ff5f57] md:size-2.5" />
          <span className="size-2 rounded-full bg-[#febc2e] md:size-2.5" />
          <span className="size-2 rounded-full bg-[#28c840] md:size-2.5" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-full bg-surface-2 px-3 py-1 font-mono text-[10px] text-fg-3 md:px-4 md:text-[11px]">{url}</span>
        <span className="w-[30px] shrink-0 md:w-[38px]" aria-hidden />
      </div>
      {children}
    </div>
  );
}

/** A phone with a black bezel. Size it with a width class. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[18%/8.4%] bg-black p-[3%] shadow-float ring-1 ring-white/10", className)}>
      <div className="relative overflow-hidden rounded-[15.5%/7.2%] bg-black">{children}</div>
    </div>
  );
}

/** A tablet held sideways. */
export function TabletFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-[22px] bg-black p-2 shadow-float ring-1 ring-white/10 md:rounded-[28px] md:p-3", className)}>
      <div className="relative overflow-hidden rounded-[14px] bg-black md:rounded-[18px]">{children}</div>
    </div>
  );
}

/** A screenshot filling a card: cropped from the top, or shown whole on its own background. */
export function CardImage({ shot, sizes, className }: { shot: CardShot; sizes: string; className?: string }) {
  return (
    <div className={cn("absolute inset-0", className)} style={shot.bg ? { background: shot.bg } : undefined}>
      <Image
        src={shot.src}
        alt={shot.alt}
        fill
        sizes={sizes}
        placeholder="blur"
        className={shot.fit === "top" ? "object-cover object-top" : "object-contain p-5 md:p-8"}
      />
    </div>
  );
}

/** A caption under a picture: a short label and a line of detail. */
export function Caption({ label, children, className }: { label: string; children?: ReactNode; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px] leading-5 text-fg-3", className)}>
      <span className="label text-[10px] text-fg-2">{label}</span>
      {children}
    </p>
  );
}
