import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { Contact } from "@/components/Contact";
import { NextLink } from "@/components/ui";
import { pageMetadata, sectionSchema } from "@/lib/seo";

const title = "Contact";
const description =
  "Contact Shageeth Pratheep, software engineer in Sri Lanka: email, GitHub, LinkedIn, or download his CV.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/contact", siteImage: true });

export default function Page() {
  return (
    <div className="flex flex-col gap-24 pt-36 md:pt-44">
      <JsonLd data={sectionSchema(title, "/contact", description)} />
      {/* The section's own heading is an h2 (it is shared with the home page); this page's h1 names it. */}
      <h1 className="sr-only">Contact Shageeth Pratheep</h1>
      <Contact />
      <NextLink href="/" label="Home" />
    </div>
  );
}
