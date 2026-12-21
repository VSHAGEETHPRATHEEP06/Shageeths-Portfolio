import Link from "next/link";
import { projects, stack } from "@/content/site";
import { SectionHead, Tag } from "./ui";

const titleOf = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug;

/** "Stack": the skills from my CV, grouped by area, each linked to the projects on this site that use them. */
export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="flex flex-col gap-10 px-5 md:gap-14 md:px-10">
      <SectionHead num="05" id="stack" title="Stack" meta={`${stack.length} areas`} />

      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 md:pl-20 xl:grid-cols-3">
        {stack.map((g, i) => (
          <div
            key={g.area}
            className="flex flex-col gap-4 border-t border-line pt-5"
            data-reveal
            suppressHydrationWarning
            style={{ ["--d" as string]: `${(i % 3) * 90}ms` }}
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[22px] font-semibold tracking-[-0.025em]">{g.area}</h3>
              <span className="font-mono text-[11px] text-fg-3">{String(g.items.length).padStart(2, "0")}</span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s, k) => (
                <li key={s} className="seq" style={{ ["--k" as string]: k * 0.5 }}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
            {g.usedIn && (
              <p className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 font-mono text-[11px] text-fg-3">
                <span>Used in</span>
                {g.usedIn.map((slug, k) => (
                  <span key={slug} className="flex items-center gap-2">
                    {k > 0 && <span aria-hidden>·</span>}
                    <Link href={`/work/${slug}`} className="text-fg-2 underline decoration-line-strong underline-offset-4 hover:text-accent">
                      {titleOf(slug)}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
