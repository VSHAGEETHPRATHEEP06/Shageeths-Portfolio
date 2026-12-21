import { site } from "@/content/site";
import { getActivity, getRepos } from "@/lib/github";
import { ArrowUpRight } from "./icons";
import { CountUp } from "./motion/CountUp";
import { Parallax } from "./motion/Parallax";
import { cn, SectionHead } from "./ui";

// Contribution levels, from empty to the accent blue (the middle steps are deeper blues from the MetaSyntax logo).
const SHADE = ["bg-white/[0.05]", "bg-[#0b2f3d]", "bg-[#0b5a78]", "bg-[#0a93be]", "bg-accent"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// GitHub's own language colours.
const LANG: Record<string, string> = { Java: "#b07219", TypeScript: "#3178c6", JavaScript: "#f1e05a", "C#": "#178600", Python: "#3572a5", HTML: "#e34c26" };
const monthYear = (iso: string) => `${MONTHS[new Date(iso).getUTCMonth()]} ${new Date(iso).getUTCFullYear()}`;

function streaks(days: number[]) {
  let longest = 0, run = 0;
  for (const d of days) {
    run = d > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  return { longest };
}

/** "Shipping activity": the GitHub contribution calendar and a few public repositories, read once a day. */
export async function Shipping() {
  const [{ days, start, total, real }, repos] = await Promise.all([getActivity(), getRepos()]);
  const weeks: number[][] = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  const mobileFrom = Math.max(0, weeks.length - 26);

  // Month label over the first week that starts in a new month.
  const labels: (string | null)[] = weeks.map(() => null);
  if (start) {
    const t0 = Date.parse(`${start}T00:00:00Z`);
    let last = -1;
    weeks.forEach((_, w) => {
      const m = new Date(t0 + w * 7 * 86400000).getUTCMonth();
      if (m !== last) {
        // skip a label that would crowd the previous one
        if (!labels.slice(Math.max(0, w - 3), w).some(Boolean)) labels[w] = MONTHS[m];
        last = m;
      }
    });
  }

  const active = days.filter((d) => d > 0).length;
  const { longest } = streaks(days);
  const stats: [string, string][] = [
    [total != null ? String(total) : "—", "contributions in the last year"],
    [String(active), "active days"],
    [`${longest} ${longest === 1 ? "day" : "days"}`, "longest streak"],
  ];

  return (
    <section id="shipping" aria-labelledby="shipping-title" className="flex flex-col gap-10 px-5 md:gap-14 md:px-10">
      <SectionHead num="03" id="shipping" title="Shipping activity" meta={real ? "Live from GitHub" : "Sample pattern"} />

      <div className="grid gap-10 md:pl-20 xl:grid-cols-[minmax(0,1fr)_260px] xl:gap-14" data-reveal suppressHydrationWarning>
        <div className="flex flex-col gap-3">
          <div
            className="grid gap-[3px] max-md:grid-cols-[repeat(26,minmax(0,1fr))] md:grid-cols-[repeat(var(--w),minmax(0,1fr))]"
            style={{ ["--w" as string]: weeks.length }}
          >
            {weeks.map((_, w) => (
              <span key={`m${w}`} className={cn("h-4 overflow-visible font-mono text-[10px] whitespace-nowrap text-fg-3", w < mobileFrom && "max-md:hidden")}>
                {labels[w]}
              </span>
            ))}
            {weeks.map((week, w) => (
              <div key={w} className={cn("grid grid-rows-7 gap-[3px]", w < mobileFrom && "max-md:hidden")}>
                {week.map((lvl, d) => (
                  <span
                    key={d}
                    className={cn("cell aspect-square rounded-[2px]", SHADE[Math.min(lvl, 4)])}
                    style={{ ["--c" as string]: w, ["--r" as string]: d }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-fg-3">
              Less
              {SHADE.map((s) => (
                <span key={s} className={cn("size-2.5 rounded-[2px]", s)} />
              ))}
              More
            </span>
            <span className="font-mono text-[10px] text-fg-3">
              {real ? "github.com/" + site.github.handle + " · every commit, pull request and review" : "GitHub could not be reached; this is a sample pattern"}
            </span>
          </div>
        </div>

        <Parallax y={36} className="grid grid-cols-3 gap-x-6 gap-y-8 xl:grid-cols-1 xl:gap-6">
          {stats.map(([v, l], k) => (
            <div key={l} className="seq flex flex-col gap-1 border-t border-line pt-4" style={{ ["--k" as string]: k + 4 }}>
              <CountUp value={v} className="text-[34px] leading-none font-bold tracking-[-0.04em] tabular-nums" />
              <span className="label text-[10px] text-fg-3">{l}</span>
            </div>
          ))}
          <a
            href={site.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="label col-span-3 flex items-center gap-2 text-[11px] text-fg-2 hover:text-accent xl:col-span-1"
          >
            Open GitHub <ArrowUpRight size={13} />
          </a>
        </Parallax>
      </div>

      <div className="flex flex-col gap-6 md:pl-20">
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-5" data-reveal suppressHydrationWarning>
          <h3 className="text-[22px] font-semibold tracking-[-0.025em]">Public repositories</h3>
          <a
            href={`${site.github.url}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="label flex items-center gap-2 text-[10px] text-fg-3 hover:text-accent"
          >
            All on GitHub <ArrowUpRight size={12} />
          </a>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {repos.map((r, k) => (
            <li key={r.name} data-reveal="scale" suppressHydrationWarning style={{ ["--d" as string]: `${(k % 3) * 80}ms` }}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col gap-3 rounded-[20px] border border-line bg-surface p-5 transition-colors hover:border-line-strong"
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="truncate font-mono text-[14px] text-fg group-hover:text-accent">{r.name}</span>
                  <ArrowUpRight size={14} className="shrink-0 text-fg-3 group-hover:text-accent" />
                </span>
                {r.description && <span className="line-clamp-3 text-[14px] leading-6 text-fg-2">{r.description}</span>}
                <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-[11px] text-fg-3">
                  {r.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ background: LANG[r.language] ?? "var(--fg-3)" }} aria-hidden />
                      {r.language}
                    </span>
                  )}
                  {r.stars != null && (
                    <span>
                      <span aria-hidden>★</span> {r.stars}
                      <span className="sr-only"> {r.stars === 1 ? "star" : "stars"}</span>
                    </span>
                  )}
                  {r.pushed && <span>Updated {monthYear(r.pushed)}</span>}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
