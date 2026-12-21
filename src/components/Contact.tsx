import { contact, site } from "@/content/site";
import { ArrowRight } from "./icons";
import { Chars } from "./motion/Chars";
import { Parallax } from "./motion/Parallax";
import { NeuralField } from "./NeuralField";
import { SectionHead } from "./ui";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate flex flex-col gap-10 px-5 pb-16 md:gap-12 md:px-10 md:pb-24">
      {/* Clipped here, so the field's parallax offset cannot make the page taller than the footer. */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <Parallax y={-90} className="absolute inset-0">
          <NeuralField
            density={0.9}
            accentShare={0.22}
            className="absolute top-[22%] right-[-35%] aspect-square w-[120%] [mask-image:radial-gradient(closest-side,#000_70%,transparent)] md:top-[8%] md:right-[-10%] md:w-[70%] xl:top-[2%] xl:right-0 xl:w-[46%]"
          />
        </Parallax>
      </div>
      <SectionHead num="09" id="contact" eyebrow="Contact" />

      <div className="flex flex-col gap-10 md:pl-20 md:gap-14">
        <h2 id="contact-title" className="display text-[26vw] md:text-[19vw] xl:text-[15vw] min-[1440px]:text-[216px]" data-reveal suppressHydrationWarning>
          <Chars text={contact.heading} step={45} />
        </h2>
        <p className="max-w-[40ch] text-[18px] leading-7 text-fg-2" data-reveal suppressHydrationWarning style={{ ["--d" as string]: "250ms" }}>
          {contact.text}
        </p>
        {/* The three small links move as one group, so they never split across lines. */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-6" data-reveal suppressHydrationWarning style={{ ["--d" as string]: "400ms" }}>
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center justify-between gap-4 rounded-full bg-accent px-7 py-4 font-mono text-[14px] text-on-accent transition-transform hover:scale-[1.02] max-sm:w-full md:text-[15px]"
          >
            {site.email}
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <div className="flex items-center gap-8 max-sm:w-full max-sm:justify-between max-sm:px-2">
            <a href={site.github.url} target="_blank" rel="noopener noreferrer" className="label py-2 text-[11px] text-fg hover:text-accent">
              GitHub ↗
            </a>
            <a href={site.linkedin.url} target="_blank" rel="noopener noreferrer" className="label py-2 text-[11px] text-fg hover:text-accent">
              LinkedIn ↗
            </a>
            <a href={site.cvPath} download className="label py-2 text-[11px] text-fg hover:text-accent">
              CV ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
