import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { CaseStudy } from "@/components/CaseStudy";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { Chars } from "@/components/motion/Chars";
import { MetaChargeFlow, Showcase } from "@/components/Showcase";
import { Simulator } from "@/components/Simulator";
import { LiveDot, NextLink, Tag } from "@/components/ui";
import { brand } from "@/content/brand";
import { caseStudies, decisions, metacharge, projects } from "@/content/site";
import { fitDisplay } from "@/lib/fit";
import { pageMetadata, projectSchema } from "@/lib/seo";

// Everything below the back link depends on the slug, so there is no shared shell worth
// prefetching. Each project page is prerendered by generateStaticParams instead.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.title}: ${p.category}`,
    description: p.summary,
    path: `/work/${p.slug}`,
    keywords: [p.title, ...p.stack],
    image: { url: `/work/${p.slug}/opengraph-image`, alt: `${p.title}: ${p.category}` },
  });
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="flex flex-col gap-20 pt-32 md:gap-28 md:pt-40">
      <JsonLd data={projectSchema(p)} />
      <div className="flex flex-col gap-10 px-5 md:px-10">
        <Link href="/#work" className="fade-load label flex w-fit items-center gap-2 text-[10px] text-fg-3 hover:text-fg">
          <ArrowLeft size={13} /> All work
        </Link>
        <div className="grid gap-6 md:grid-cols-[80px_minmax(0,1fr)]">
          <span className="fade-load font-mono text-[12px] tracking-[0.12em] text-accent [--d:80ms] md:pt-4">({String(i + 1).padStart(2, "0")})</span>
          <div className="@container flex flex-col gap-6">
            <h1 className="display" style={{ fontSize: fitDisplay(p.title) }}>
              <Chars text={p.title} on="load" delay={120} />
            </h1>
            <div className="fade-load flex flex-wrap items-center gap-x-6 gap-y-3 [--d:550ms]">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface px-4 py-2">
                {p.status === "In progress" ? <LiveDot className="size-1.5" /> : <span className="size-1.5 rounded-full bg-fg-2" />}
                <span className="label text-[10px]">{p.status}</span>
              </span>
              <span className="label text-[10px] text-fg-2">{p.category}</span>
              <span className="label text-[10px] text-fg-3">{p.year}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-12 px-5 md:px-10 md:pl-[120px] xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:gap-20">
        <div className="flex flex-col gap-8">
          <p data-reveal suppressHydrationWarning className="text-[22px] leading-[1.45] tracking-[-0.01em] md:text-[26px]">
            {p.summary}
          </p>
          <ul data-reveal suppressHydrationWarning className="flex flex-col gap-4">
            {p.points.map((pt, k) => (
              <li key={pt} style={{ ["--k" as string]: k }} className="seq relative pl-6 text-[16px] leading-7 text-fg-2 before:absolute before:top-[12px] before:left-0 before:size-1.5 before:rounded-full before:bg-accent">
                {pt}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-8">
          <div data-reveal suppressHydrationWarning className="flex flex-col gap-3 border-t border-line pt-5 [--d:120ms]">
            <span className="label text-[10px] text-fg-3">Stack</span>
            <div className="flex flex-wrap gap-2">
              {p.stack.map((s, k) => (
                <Tag key={s} className="seq" style={{ ["--k" as string]: k * 0.5 }}>
                  {s}
                </Tag>
              ))}
            </div>
          </div>
          {p.links.length > 0 && (
            <div data-reveal suppressHydrationWarning className="flex flex-col gap-3 border-t border-line pt-5 [--d:240ms]">
              <span className="label text-[10px] text-fg-3">Links</span>
              <div className="flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-[13px] text-on-accent"
                  >
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          )}
          {p.logo && (
            <div data-reveal suppressHydrationWarning className="flex flex-col gap-3 border-t border-line pt-5 [--d:360ms]">
              <span className="label text-[10px] text-fg-3">Logo</span>
              <div className="flex items-center justify-center rounded-[20px] border border-line bg-surface px-8 py-7">
                <Image
                  src={brand[p.logo].logoOnDark.src}
                  width={brand[p.logo].logoOnDark.width}
                  height={brand[p.logo].logoOnDark.height}
                  alt={`${brand[p.logo].name} logo`}
                  sizes="220px"
                  className="h-auto w-full max-w-[220px]"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-5 md:px-10 md:pl-[120px]">
        {p.preview === "metacharge" ? (
          <div className="flex flex-col gap-20 md:gap-28">
            <MetaChargeFlow />
            <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] xl:gap-16">
              <div data-reveal="scale" suppressHydrationWarning className="h-full">
                <Simulator className="h-full" />
              </div>
              <div className="flex flex-col gap-10">
                <dl data-reveal suppressHydrationWarning className="grid gap-x-8 gap-y-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
                  {metacharge.facts.map(([k, v], n) => (
                    <Fragment key={k}>
                      <dt style={{ ["--k" as string]: n }} className="seq label border-t border-line pt-4 text-[10px] text-fg-3">{k}</dt>
                      <dd style={{ ["--k" as string]: n }} className="seq border-line pt-4 text-[15px] leading-6 text-fg max-sm:-mt-3 sm:border-t">{v}</dd>
                    </Fragment>
                  ))}
                </dl>
                <div className="flex flex-col gap-4">
                  <span data-reveal suppressHydrationWarning className="label text-[10px] text-fg-3">
                    Roadmap
                  </span>
                  <ol className="grid gap-3 md:grid-cols-3">
                    {metacharge.phases.map(([ph, t], n) => (
                      <li
                        key={ph}
                        data-reveal="scale"
                        suppressHydrationWarning
                        style={{ ["--d" as string]: `${n * 110}ms` }}
                        className="rounded-[20px] border border-line bg-surface p-4"
                      >
                        <span className="font-mono text-[12px] text-accent">{ph}</span>
                        <p className="mt-2 text-[13px] leading-5 text-fg-2">{t}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Showcase slug={p.slug} />
        )}
      </div>

      {caseStudies[p.slug] && (
        <div className="px-5 md:px-10 md:pl-[120px]">
          <CaseStudy study={caseStudies[p.slug]} decisions={p.slug === "trucketa" ? decisions.items.length : undefined} />
        </div>
      )}

      <NextLink href={`/work/${next.slug}`} label={next.title} />
    </article>
  );
}
