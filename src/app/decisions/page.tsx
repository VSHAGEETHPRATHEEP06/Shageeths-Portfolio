import type { Metadata } from "next";
import { Decisions } from "@/components/Decisions";
import { JsonLd } from "@/components/JsonLd";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "Engineering decisions";
const description =
  "The 22 architecture decision records behind TruckETA, one line each: Kafka Streams on event time, exactly-once processing, calibrated delivery windows, dwell-based arrivals, and the load test.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/decisions", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/decisions", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">Shageeth Pratheep&apos;s engineering decisions</h1>
      <Decisions />
      <NextLink href="/about" label="About" />
    </div>
  );
}
