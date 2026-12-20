import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Shipping } from "@/components/Shipping";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "Shipping activity";
const description =
  "Shageeth Pratheep's public GitHub contribution calendar, refreshed once a day: commits, pull requests and reviews over the last year.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/shipping", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/shipping", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">Shageeth Pratheep&apos;s shipping activity on GitHub</h1>
      <Shipping />
      <NextLink href="/experience" label="Experience" />
    </div>
  );
}
