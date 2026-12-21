import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Research } from "@/components/Research";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "Research";
const description =
  "TRACES, Shageeth Pratheep's co-authored research: a post-quantum, blockchain and language-model defence for software-defined vehicle networks, with its test results and V2I benchmarks.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/research", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/research", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">Research by Shageeth Pratheep: TRACES</h1>
      <Research />
      <NextLink href="/decisions" label="Decisions" />
    </div>
  );
}
