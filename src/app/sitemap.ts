import type { MetadataRoute } from "next";
import { cards, shots } from "@/content/media";
import { projects, site } from "@/content/site";
import { abs } from "@/lib/seo";

/** Every page, with its pictures, so search engines can index the screenshots too. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = site.updated;
  const sections = ["work", "shipping", "experience", "stack", "research", "decisions", "about", "contact"];
  // Each project's screenshots, by slug (media.ts groups them under shorter keys).
  const pictures: Record<string, string[]> = {
    metacharge: Object.values(shots.metacharge).map((s) => abs(s.src.src)),
    "splashplay-villa": Object.values(shots.splashplay).map((s) => abs(s.src.src)),
    trucketa: Object.values(shots.trucketa).map((s) => abs(s.src.src)),
    traces: Object.values(shots.traces).map((s) => abs(s.src.src)),
    medusa: Object.values(shots.medusa).map((s) => abs(s.src.src)),
    "hindu-college-lms": Object.values(shots.hinducollege).map((s) => abs(s.src.src)),
    "metasyntax-io": Object.values(shots.metasyntax).map((s) => abs(s.src.src)),
  };
  return [
    { url: site.url, lastModified, changeFrequency: "monthly", priority: 1, images: [abs(site.photo.src)] },
    ...sections.map((s) => ({ url: abs(`/${s}`), lastModified, changeFrequency: s === "shipping" ? ("daily" as const) : ("monthly" as const), priority: 0.7 })),
    ...projects.map((p) => ({
      url: abs(`/work/${p.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: pictures[p.slug] ?? (cards[p.slug] ? [abs(cards[p.slug].wide.src.src)] : []),
    })),
    { url: abs(site.cvPath), lastModified, changeFrequency: "monthly", priority: 0.5 },
  ];
}
