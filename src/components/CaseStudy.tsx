import Link from "next/link";
import { diagrams } from "@/content/diagrams";
import type { CaseStudy as Study } from "@/content/site";
import { Diagram } from "./Diagram";
import { ArrowUpRight } from "./icons";

/**
 * A project's case study: the problem, the constraints, the approach, the trade-offs and the result,
 * then its architecture as a diagram.
 */
export function CaseStudy({ study, decisions }: { study: Study; decisions?: number }) {
  const parts: [string, string | string[]][] = [
    ["The problem", study.problem],
    ["Constraints", study.constraints],
    ["Approach", study.approach],
    ["Trade-offs", study.tradeoffs],
    ["Result", study.result],
  ];
  return (
    <section aria-labelledby="case-study" className="flex flex-col gap-12 md:gap-16">
      <div className="flex flex-col gap-3 border-t border-line pt-6" data-reveal suppressHydrationWarning>
        <span className="label text-[10px] text-accent">Case study</span>
        <h2 id="case-study" className="text-[34px] leading-[1.05] font-bold tracking-[-0.04em] md:text-[48px]">
          How it is built, and why
        </h2>
      </div>

      <dl className="grid gap-x-12 gap-y-10 xl:grid-cols-[200px_minmax(0,1fr)]">
        {parts.map(([label, body]) => (
          <div key={label} className="contents">
            <dt className="label border-line pt-1 text-[10px] text-fg-3 xl:border-t xl:pt-5" data-reveal suppressHydrationWarning>
              {label}
            </dt>
            <dd className="border-line max-xl:-mt-7 xl:border-t xl:pt-4" data-reveal suppressHydrationWarning style={{ ["--d" as string]: "80ms" }}>
              {typeof body === "string" ? (
                <p className="max-w-[70ch] text-[19px] leading-8 tracking-[-0.01em] md:text-[21px]">{body}</p>
              ) : (
                <ul className="flex max-w-[78ch] flex-col gap-3">
                  {body.map((b, k) => (
                    <li
                      key={b}
                      style={{ ["--k" as string]: k }}
                      className="seq relative pl-6 text-[16px] leading-7 text-fg-2 before:absolute before:top-[12px] before:left-0 before:size-1.5 before:rounded-full before:bg-accent"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </dd>
          </div>
        ))}
      </dl>

      <Diagram id={`fig-${study.diagram}`} data={diagrams[study.diagram]} figure={1} />

      {decisions != null && (
        <Link href="/decisions" className="label flex w-fit items-center gap-2 text-[11px] text-fg-2 hover:text-accent" data-reveal suppressHydrationWarning>
          All {decisions} engineering decisions <ArrowUpRight size={13} />
        </Link>
      )}
    </section>
  );
}
