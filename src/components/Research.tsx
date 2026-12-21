import Link from "next/link";
import { research } from "@/content/site";
import { ArrowUpRight, Check } from "./icons";
import { CountUp } from "./motion/CountUp";
import { Parallax } from "./motion/Parallax";
import { SectionHead, Tag } from "./ui";

export function TestReport() {
  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-[24px] border border-line bg-surface p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[15px] font-semibold">Test report</span>
          <span className="rounded-full bg-accent px-2.5 py-0.5 font-mono text-[10px] text-on-accent">{research.report.length} passed</span>
        </div>
        <ul>
          {research.report.map(([k, v], i) => (
            <li key={k} className="seq flex items-center gap-3 border-t border-line py-3.5" style={{ ["--k" as string]: i }}>
              <Check size={14} className="tick shrink-0 text-accent" style={{ ["--k" as string]: i }} />
              <span className="flex-1 text-[14px] text-fg-2">{k}</span>
              <span className="font-mono text-[13px] whitespace-nowrap text-fg">{v}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[24px] border border-line bg-surface p-5 md:p-6">
        <p className="text-[15px] font-semibold">{research.v2i.title}</p>
        <p className="mt-1 text-[14px] leading-6 text-fg-2">{research.v2i.text}</p>
        <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
          {research.v2i.bench.map(([k, v], i) => (
            <div key={k} className="seq bg-surface p-3" style={{ ["--k" as string]: i + 4 }}>
              <CountUp value={v} className="block text-[20px] font-bold tracking-[-0.03em]" />
              <p className="label mt-1 text-[9px] text-fg-3">{k}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="flex flex-col gap-10 px-5 md:gap-14 md:px-10">
      <SectionHead num="06" id="research" title="Research" meta="University of Ruhuna" />

      <div className="grid gap-10 md:pl-20 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-16">
        <div className="flex flex-col gap-6" data-reveal suppressHydrationWarning>
          <h3 className="seq text-[30px] leading-[1.05] font-bold tracking-[-0.04em] md:text-[40px]">{research.title}</h3>
          <p className="seq max-w-[60ch] text-[16px] leading-7 text-fg-2" style={{ ["--k" as string]: 1 }}>{research.text}</p>
          <div className="flex flex-wrap gap-2">
            {research.tags.map((t, i) => (
              <span key={t} className="seq" style={{ ["--k" as string]: 2 + i * 0.5 }}>
                <Tag>{t}</Tag>
              </span>
            ))}
          </div>
          <p className="seq label text-[10px] text-fg-3" style={{ ["--k" as string]: 6 }}>{research.meta}</p>
          <Link href="/work/traces" className="seq label flex w-fit items-center gap-2 text-[11px] text-fg hover:text-accent" style={{ ["--k" as string]: 7 }}>
            Read more <ArrowUpRight size={13} />
          </Link>
        </div>
        <Parallax y={50}>
          <div data-reveal suppressHydrationWarning>
            <TestReport />
          </div>
        </Parallax>
      </div>
    </section>
  );
}
