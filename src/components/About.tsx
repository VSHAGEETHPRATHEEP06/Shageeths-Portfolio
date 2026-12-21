import Image from "next/image";
import { brand } from "@/content/brand";
import { about, metrics } from "@/content/site";
import { Faq } from "./Faq";
import { CountUp } from "./motion/CountUp";
import { Parallax } from "./motion/Parallax";
import { ScrubWords } from "./motion/ScrubWords";
import { LiveDot, SectionHead } from "./ui";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="flex flex-col gap-12 px-5 md:gap-16 md:px-10">
      <SectionHead num="08" id="about" eyebrow="About" />

      <div className="flex flex-col gap-14 md:pl-20 md:gap-20">
        <h2 id="about-title" className="max-w-[16ch] text-[44px] leading-[1.02] font-bold tracking-[-0.045em] md:text-[64px] xl:text-[60px]">
          <ScrubWords parts={[{ text: about.headA }, { text: about.headB, className: "text-accent" }]} />
        </h2>

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {about.columns.map((c, i) => (
            <div key={c.label} className="flex flex-col gap-2 border-t border-line pt-5" data-reveal suppressHydrationWarning style={{ ["--d" as string]: `${i * 90}ms` }}>
              <span className="label text-[10px] text-fg-3">{c.label}</span>
              <span className="flex items-center gap-2.5 text-[22px] font-semibold tracking-[-0.025em]">
                {c.logo && <Image src={brand[c.logo].mark} alt="" width={44} height={22} className="h-[22px] w-auto" />}
                {c.title}
              </span>
              <span className="text-[14px] text-fg-2">{c.sub}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-10 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] xl:gap-16">
          <p className="max-w-[62ch] text-[18px] leading-8 text-fg-2" data-reveal suppressHydrationWarning>
            {about.text}
          </p>
          <Parallax y={44}>
            <div className="flex flex-col gap-3 rounded-[24px] border border-line bg-surface p-5 md:p-6" data-reveal="scale" suppressHydrationWarning style={{ ["--d" as string]: "120ms" }}>
              <span className="font-mono text-[11px] text-fg-3">now.md</span>
              <ul className="flex flex-col gap-2.5">
                {about.now.map((n, i) => (
                  <li key={n} className="seq flex items-center gap-3 text-[15px]" style={{ ["--k" as string]: i + 2 }}>
                    <LiveDot className="size-1.5" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </Parallax>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 xl:grid-cols-4" data-reveal suppressHydrationWarning>
          {metrics.map((m, i) => (
            <div key={m.label} className="seq flex flex-col gap-3 border-t border-line pt-5" style={{ ["--k" as string]: i }}>
              <CountUp value={m.value} className="text-[44px] leading-none font-bold tracking-[-0.05em] tabular-nums md:text-[56px]" />
              <span className="max-w-[28ch] text-[13px] leading-5 text-fg-2">{m.label}</span>
            </div>
          ))}
        </div>

        <Faq />
      </div>
    </section>
  );
}
