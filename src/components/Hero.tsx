import Link from "next/link";
import { hero, marquee, site } from "@/content/site";
import { ArrowDown, Spark } from "./icons";
import { NeuralField } from "./NeuralField";
import { Chars } from "./motion/Chars";
import { MarqueeTrack } from "./motion/MarqueeTrack";
import { Parallax } from "./motion/Parallax";
import { LiveDot } from "./ui";

export function Hero() {
  return (
    <section aria-label="Introduction" className="relative isolate flex min-h-[min(100svh,980px)] overflow-x-clip flex-col justify-end pt-36 pb-14 md:pt-44 md:pb-16">
      {/* As the hero scrolls away, the field sinks and fades, and the two names drift apart. */}
      <Parallax by="section" out={{ y: 240, opacity: 0.2 }} className="absolute inset-0 -z-10">
        <NeuralField className="absolute [mask-image:radial-gradient(closest-side,#000_72%,transparent)] top-[4%] right-[-30%] aspect-square w-[150%] md:top-[2%] md:right-[-14%] md:w-[95%] xl:top-[-4%] xl:right-[-6%] xl:w-[68%]" />
      </Parallax>

      <h1 className="display px-5 text-[20.4vw] md:px-10 xl:text-[17.4vw] min-[1440px]:text-[250px]">
        <Parallax as="span" by="section" out={{ x: "-9vw" }} className="block">
          <Chars text={site.first} on="load" delay={150} />
        </Parallax>
        <Parallax as="span" by="section" out={{ x: "9vw" }} className="text-outline -mt-[0.04em] block">
          <Chars text={site.last} on="load" delay={430} />
        </Parallax>
        <span className="sr-only">, {site.role}</span>
      </h1>

      <Parallax by="section" out={{ y: -70, opacity: 0 }}>
        <div className="fade-load mt-16 grid gap-8 px-5 [--d:950ms] md:mt-24 md:grid-cols-[80px_minmax(0,1fr)_auto] md:items-end md:px-10">
          <span className="font-mono text-[12px] tracking-[0.12em] text-accent md:self-start md:pt-1.5">(01)</span>
          <div className="flex flex-col gap-8">
            <p className="max-w-[34ch] text-[24px] leading-[1.4] text-fg md:text-[22px] md:leading-[1.45] xl:max-w-[30ch] xl:text-[19px]">
              {hero.intro} <span className="max-md:hidden">{hero.more}</span>
            </p>
            <Link href="/work/metacharge" className="w-fit xl:hidden">
              <span className="inline-flex items-center gap-4 rounded-full border border-line-strong bg-surface px-6 py-4">
                <LiveDot />
                <span className="label text-[12px] text-fg">Now building: {hero.building}</span>
              </span>
            </Link>
          </div>
          <div className="flex flex-col items-end gap-6 max-xl:hidden">
            <a href="#work" className="label flex items-center gap-2 text-[10px] text-fg-3 hover:text-fg">
              Scroll to explore <ArrowDown size={12} className="cue" />
            </a>
            <Link href="/work/metacharge" className="inline-flex items-center gap-3 rounded-full border border-line-strong bg-surface px-5 py-3 transition-colors hover:border-accent">
              <LiveDot className="size-1.5" />
              <span className="label text-[10px] text-fg">Now building: {hero.building}</span>
            </Link>
          </div>
        </div>
      </Parallax>
    </section>
  );
}

/** The tilted accent band of skills. Two copies of the list scroll as one seamless loop. */
export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    // Clipped sideways only: the tilted band is wider than the screen and would widen the page on phones.
    <Parallax y={34} className="relative z-10 overflow-x-clip">
      <div className="relative -mx-[2%] -rotate-2 overflow-hidden bg-accent py-4 text-on-accent select-none md:py-5" aria-label={`Skills: ${marquee.join(", ")}`}>
        <div className="marquee flex">
          <MarqueeTrack className="marquee-track flex shrink-0 animate-marquee items-center gap-8 pr-8 md:gap-12 md:pr-12">
            {items.map((m, i) => (
              <span key={i} className="flex shrink-0 items-center gap-8 md:gap-12">
                <span className="text-[30px] leading-none font-bold tracking-[-0.035em] whitespace-nowrap md:text-[40px] xl:text-[28px]">{m}</span>
                <Spark size={18} />
              </span>
            ))}
          </MarqueeTrack>
        </div>
      </div>
    </Parallax>
  );
}
