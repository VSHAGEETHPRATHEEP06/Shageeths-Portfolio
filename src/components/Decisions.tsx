import Link from "next/link";
import { decisions } from "@/content/site";
import { ArrowUpRight } from "./icons";
import { SectionHead } from "./ui";

/** How many records show before "Show all". */
const FIRST = 8;

function Row({ d }: { d: (typeof decisions.items)[number] }) {
  const [num, file, title, line] = d;
  const proposed = num === "0022";
  return (
    <li className="border-t border-line">
      <a
        href={`${decisions.base}${num}-${file}.md`}
        target="_blank"
        rel="noopener noreferrer"
        className="group grid grid-cols-[52px_minmax(0,1fr)_20px] gap-x-3 py-5 md:grid-cols-[64px_minmax(0,1fr)_20px]"
      >
        <span className="font-mono text-[12px] text-accent">{num}</span>
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="flex flex-wrap items-center gap-2 text-[17px] leading-snug font-semibold tracking-[-0.015em] group-hover:text-accent md:text-[18px]">
            {title}
            {proposed && <span className="rounded-full border border-line-strong px-2 py-0.5 font-mono text-[10px] font-normal text-fg-2">Proposed</span>}
          </span>
          <span className="text-[14px] leading-6 text-fg-2">{line}</span>
        </span>
        <ArrowUpRight size={15} className="mt-1 text-fg-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </a>
    </li>
  );
}

/** "Engineering decisions": TruckETA's architecture decision records, one line each, linked to the full record. */
export function Decisions() {
  const all = decisions.items;
  return (
    <section id="decisions" aria-labelledby="decisions-title" className="flex flex-col gap-10 px-5 md:gap-14 md:px-10">
      <SectionHead num="07" id="decisions" title="Engineering decisions" meta={`TruckETA · ${all.length} ADRs`} />

      <div className="flex flex-col gap-8 md:pl-20">
        <p className="max-w-[64ch] text-[18px] leading-8 text-fg-2" data-reveal suppressHydrationWarning>
          In{" "}
          <Link href="/work/trucketa" className="text-fg underline decoration-line-strong underline-offset-4 hover:text-accent">
            TruckETA
          </Link>
          , every decision that had a real alternative gets a short record: the context, the decision and its consequences. Here is each one in a line; the full
          record is on GitHub.
        </p>

        <ol className="grid border-b border-line md:grid-cols-2 md:gap-x-10" data-reveal suppressHydrationWarning>
          {all.slice(0, FIRST).map((d) => (
            <Row key={d[0]} d={d} />
          ))}
        </ol>

        <details className="group">
          <summary className="label flex w-fit cursor-pointer list-none items-center gap-3 rounded-full border border-line-strong px-5 py-3 text-[11px] text-fg hover:border-accent hover:text-accent [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Show all {all.length}</span>
            <span className="hidden group-open:inline">Show fewer</span>
            <span aria-hidden className="transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <ol className="mt-6 grid border-b border-line md:grid-cols-2 md:gap-x-10">
            {all.slice(FIRST).map((d) => (
              <Row key={d[0]} d={d} />
            ))}
          </ol>
        </details>

        <a href={`${decisions.repo}/tree/main/docs/adr`} target="_blank" rel="noopener noreferrer" className="label flex w-fit items-center gap-2 text-[11px] text-fg-2 hover:text-accent">
          All records on GitHub <ArrowUpRight size={13} />
        </a>
      </div>
    </section>
  );
}
