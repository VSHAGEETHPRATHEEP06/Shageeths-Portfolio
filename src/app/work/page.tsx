import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Work } from "@/components/Work";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "Selected work";
const description =
  "Selected work by Shageeth Pratheep: MetaCharge, SplashPlay Villa, TruckETA, TRACES, MEDUSA, Hindu College LMS and metasyntax.io, with real screenshots and the engineering behind each.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/work", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/work", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">Selected work by Shageeth Pratheep</h1>
      <Work />
      <NextLink href="/shipping" label="Shipping" />
    </div>
  );
}
