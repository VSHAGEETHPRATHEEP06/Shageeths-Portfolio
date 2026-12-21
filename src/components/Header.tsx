"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type MouseEvent } from "react";
import { nav, site } from "@/content/site";
import { getLenis, HEADER_OFFSET } from "@/lib/motion";
import { ArrowUpRight } from "./icons";
import { cn, LiveDot } from "./ui";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const home = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const id = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock the page behind the open menu; Escape closes it.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // On the home page a menu link glides to its section; elsewhere it opens the home page there.
  const goTo = (e: MouseEvent, id: string) => {
    setOpen(false);
    if (!home) return;
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    history.replaceState(null, "", `#${id}`);
    const lenis = getLenis();
    if (lenis) {
      lenis.start();
      lenis.scrollTo(el, { offset: -HEADER_OFFSET, force: true });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter] duration-300",
          scrolled && !open && "bg-bg/70 backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 pt-[max(16px,env(safe-area-inset-top))] pb-4 md:px-10 md:pt-6">
          <Link href="/" className="flex items-baseline gap-3 max-md:flex-col max-md:gap-1" onClick={() => setOpen(false)}>
            <span className="text-[19px] font-bold tracking-[-0.03em] md:text-[17px]">{site.shortName}</span>
            <span className="font-mono text-[11px] tracking-[0.12em] text-fg-3">©{site.year}</span>
          </Link>
          <span className="label mx-auto text-[10px] text-fg-3 max-lg:hidden">{site.tagline}</span>
          <span className="label ml-auto flex items-center gap-3 text-[10px] text-fg-2 max-md:hidden lg:ml-0">
            <LiveDot className="size-1.5" />
            {site.city}
            <span className="text-fg-3">{site.timezone}</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="label ml-auto rounded-full border border-line-strong bg-surface px-6 py-3.5 text-[11px] text-fg transition-colors hover:border-accent hover:text-accent md:ml-4"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={cn(
          "fixed inset-0 z-30 flex flex-col bg-bg/95 backdrop-blur-xl transition-[opacity,visibility] duration-300",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pt-28 pb-10 md:px-10">
          <ol className="flex flex-col">
            {nav.map((n, i) => (
              <li key={n.id} className="border-t border-line last:border-b">
                <Link
                  href={home ? `#${n.id}` : `/#${n.id}`}
                  onClick={(e) => goTo(e, n.id)}
                  className="group grid grid-cols-[56px_minmax(0,1fr)_auto] items-center py-3 md:py-4"
                  style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                >
                  <span className="font-mono text-xs text-fg-3 group-hover:text-accent">{n.num}</span>
                  <span className="text-[40px] leading-none font-bold tracking-[-0.045em] text-fg-dim transition-colors group-hover:text-fg md:text-[64px]">
                    {n.label}
                  </span>
                  <ArrowUpRight size={22} className="text-fg-3 transition-colors group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={`mailto:${site.email}`} className="rounded-full bg-accent px-6 py-3.5 font-mono text-sm text-on-accent">
              {site.email}
            </a>
            <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="label text-fg-2 hover:text-accent">GitHub ↗</a>
            <a href={site.linkedin.url} target="_blank" rel="noopener noreferrer" className="label text-fg-2 hover:text-accent">LinkedIn ↗</a>
            <a href={site.cvPath} download className="label text-fg-2 hover:text-accent">CV ↓</a>
          </div>
        </nav>
      </div>
    </>
  );
}
