import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Experience } from "@/components/Experience";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "Experience";
const description =
  "Shageeth Pratheep's experience, shown as a git log: founder of MetaSyntax, software engineer at DreamX Tech, TRACES research, Neirah Tech Solution and Softcox.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/experience", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/experience", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">Shageeth Pratheep&apos;s experience</h1>
      <Experience />
      <NextLink href="/research" label="Research" />
    </div>
  );
}
