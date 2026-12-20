import { site } from "@/content/site";

export function Footer() {
  return (
    <footer data-reveal="fade" suppressHydrationWarning className="mx-5 mt-auto flex items-center justify-between gap-4 border-t border-line py-8 pb-[max(32px,env(safe-area-inset-bottom))] max-md:flex-col max-md:items-start md:mx-10">
      <span className="label text-[10px] text-fg-3">
        © {site.year} {site.name}
      </span>
      <span className="label text-[10px] text-fg-3">Next.js · Three.js · GSAP · Lenis</span>
    </footer>
  );
}
