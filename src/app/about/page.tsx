import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { About } from "@/components/About";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "About";
const description =
  "About Shageeth Pratheep: software engineer in Batticaloa, Sri Lanka, founder of MetaSyntax (Pvt) Ltd, with a B.Sc. in Computer Engineering from the University of Ruhuna (results pending).";

export const metadata: Metadata = pageMetadata({ title, description, path: "/about", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/about", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">About Shageeth Pratheep</h1>
      <About />
      <NextLink href="/contact" label="Contact" />
    </div>
  );
}
