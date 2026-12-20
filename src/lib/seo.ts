import type { Metadata } from "next";
import { brand } from "@/content/brand";
import { cards } from "@/content/media";
import { about, faq, projects, site, type Project } from "@/content/site";

/*
 * Search and answer-engine helpers: page metadata and schema.org structured data (JSON-LD).
 * Everything is built from src/content/site.ts, so the markup always matches what the page says.
 * The street address and phone number are never included: the site shows email only.
 */

export const abs = (path = "/") => new URL(path, site.url).toString();

const ID = {
  person: abs("/#person"),
  website: abs("/#website"),
  company: abs("/#metasyntax"),
  profile: abs("/#profile"),
};

/**
 * Metadata for one page: title, description, canonical URL and social cards. Setting openGraph
 * here replaces the inherited one, image included, and a nested opengraph-image file is not added
 * back either, so every page names its card: `image` for its own, `siteImage` for the site's.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  siteImage = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: { url: string; alt: string };
  siteImage?: boolean;
}): Metadata {
  const card = image ?? (siteImage ? { url: "/opengraph-image", alt: `${site.name}, ${site.role}` } : undefined);
  const images = card ? [{ ...card, width: 1200, height: 630 }] : undefined;
  return {
    title,
    description,
    keywords: keywords ? [...keywords, site.name] : undefined,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_GB", url: path, title: `${title} · ${site.name}`, description, images },
    twitter: { card: "summary_large_image", title: `${title} · ${site.name}`, description, images },
  };
}

/* ---------- structured data ---------- */

export function personSchema() {
  return {
    "@type": "Person",
    "@id": ID.person,
    name: site.name,
    alternateName: [site.legalName, site.shortName],
    url: site.url,
    image: { "@type": "ImageObject", url: abs(site.photo.src), width: site.photo.width, height: site.photo.height, caption: site.name },
    jobTitle: site.role,
    description: about.text,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "LK" },
    worksFor: [{ "@id": ID.company }, { "@type": "Organization", name: "DreamX Tech" }],
    alumniOf: { "@type": "CollegeOrUniversity", name: site.university.name, url: site.university.url },
    knowsAbout: site.skills,
    sameAs: [site.github.url, site.linkedin.url],
  };
}

export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": ID.website,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        author: { "@id": ID.person },
        publisher: { "@id": ID.person },
      },
      personSchema(),
      {
        "@type": "Organization",
        "@id": ID.company,
        name: site.company,
        url: site.companyUrl,
        logo: { "@type": "ImageObject", url: abs(brand.metasyntax.logo.src), width: brand.metasyntax.logo.width, height: brand.metasyntax.logo.height },
        founder: { "@id": ID.person },
        foundingDate: "2026-10",
        address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "LK" },
      },
    ],
  };
}

/** The home page: a profile page about me, my selected work and short answers. */
export function homeSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": ID.profile,
        url: site.url,
        name: `${site.name} · ${site.role}`,
        description: site.description,
        inLanguage: "en",
        isPartOf: { "@id": ID.website },
        mainEntity: { "@id": ID.person },
        dateModified: site.updated,
        hasPart: {
          "@type": "ItemList",
          name: "Selected work",
          itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/work/${p.slug}`), name: p.title })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": abs("/#faq"),
        url: site.url,
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };
}

export function breadcrumbs(items: [name: string, path: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}

/** A stand-alone section page (About, Experience, ...). */
export function sectionSchema(name: string, path: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": abs(`${path}#page`), url: abs(path), name: `${name} · ${site.name}`, description, isPartOf: { "@id": ID.website }, about: { "@id": ID.person } },
      breadcrumbs([[name, path]]),
    ],
  };
}

/** One project page. */
export function projectSchema(p: Project) {
  const img = cards[p.slug]?.wide.src;
  const repo = p.links.find((l) => l.href.includes("github.com"));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": repo ? "SoftwareSourceCode" : "CreativeWork",
        "@id": abs(`/work/${p.slug}#work`),
        url: abs(`/work/${p.slug}`),
        name: p.title,
        headline: `${p.title}: ${p.category}`,
        description: p.summary,
        abstract: p.points.join(" "),
        genre: p.category,
        keywords: p.stack.join(", "),
        dateCreated: p.year,
        creativeWorkStatus: p.status,
        ...(img ? { image: { "@type": "ImageObject", url: abs(img.src), width: img.width, height: img.height } } : {}),
        ...(repo ? { codeRepository: repo.href, programmingLanguage: p.stack } : {}),
        ...(p.links.length ? { sameAs: p.links.map((l) => l.href) } : {}),
        creator: { "@id": ID.person },
        author: { "@id": ID.person },
        isPartOf: { "@id": ID.website },
      },
      breadcrumbs([
        ["Work", "/work"],
        [p.title, `/work/${p.slug}`],
      ]),
    ],
  };
}
