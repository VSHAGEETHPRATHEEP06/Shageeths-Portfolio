import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Decisions } from "@/components/Decisions";
import { Experience } from "@/components/Experience";
import { Hero, Marquee } from "@/components/Hero";
import { Research } from "@/components/Research";
import { Shipping } from "@/components/Shipping";
import { Stack } from "@/components/Stack";
import { JsonLd } from "@/components/JsonLd";
import { Work } from "@/components/Work";
import { homeSchema } from "@/lib/seo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** One long page on every screen size; the menu jumps to each section. */
export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <Hero />
      <Marquee />
      <div className="flex flex-col gap-32 pt-28 md:gap-40 md:pt-36">
        <Work />
        <Shipping />
        <Experience />
        <Stack />
        <Research />
        <Decisions />
        <About />
        <Contact />
      </div>
    </>
  );
}
