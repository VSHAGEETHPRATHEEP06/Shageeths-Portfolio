import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Stack } from "@/components/Stack";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "Stack";
const description =
  "Shageeth Pratheep's technical skills by area: Java 25 and Spring Boot 4, event streaming with Kafka, PostgreSQL and Redis, AWS and Docker, testing, front end, and post-quantum security research.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/stack", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/stack", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">Shageeth Pratheep&apos;s technical stack</h1>
      <Stack />
      <NextLink href="/research" label="Research" />
    </div>
  );
}
