import { cacheLife } from "next/cache";
import { openSource, site } from "@/content/site";

/** One contribution level (0 to 4) per day, oldest first; `start` is the first day (a Sunday on GitHub). */
export type Activity = { days: number[]; start: string | null; total: number | null; real: boolean };

/** Deterministic stand-in pattern, used only when GitHub can't be reached. */
function sample(): Activity {
  let s = 7;
  const days = Array.from({ length: 52 * 7 }, (_, i) => {
    s = (s * 9301 + 49297) % 233280;
    const r = s / 233280;
    const wave = Math.sin(i / 23) * 0.25 + 0.5;
    const v = r * 0.7 + wave * 0.5;
    return v > 0.95 ? 4 : v > 0.8 ? 3 : v > 0.62 ? 2 : v > 0.45 ? 1 : 0;
  });
  return { days, start: null, total: null, real: false };
}

/**
 * Reads the contribution calendar from github.com once a day (no token needed). It counts private
 * work too, because "Include private contributions" is on in the GitHub profile settings.
 * Falls back to a sample pattern, clearly labelled, if GitHub can't be reached.
 */
export async function getActivity(): Promise<Activity> {
  "use cache";
  cacheLife("days");
  try {
    const res = await fetch(`https://github.com/users/${site.github.handle}/contributions`, {
      headers: { "User-Agent": "portfolio-site" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return sample();
    const html = await res.text();
    const cells = [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g)]
      .map((m) => ({ date: m[1], level: Number(m[2]) }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (cells.length < 50) return sample();
    const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
    return {
      days: cells.map((c) => c.level),
      start: cells[0].date,
      total: totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : null,
      real: true,
    };
  } catch {
    return sample();
  }
}

/** One public repository, as shown under Shipping. Live fields are null when GitHub can't be reached. */
export type Repo = { name: string; url: string; description: string | null; language: string | null; stars: number | null; pushed: string | null };

type GitHubRepo = { name: string; html_url: string; description: string | null; language: string | null; stargazers_count: number; pushed_at: string; fork: boolean };

/**
 * The repositories listed in openSource (src/content/site.ts), with their language, stars and last
 * push from the GitHub API, read once a day. My own note, where there is one, replaces GitHub's
 * description. If GitHub can't be reached, the list still shows, without the live details.
 */
export async function getRepos(): Promise<Repo[]> {
  "use cache";
  cacheLife("days");
  const plain = openSource.map(
    (r): Repo => ({ name: r.name, url: `${site.github.url}/${r.name}`, description: r.note ?? null, language: null, stars: null, pushed: null }),
  );
  try {
    const res = await fetch(`https://api.github.com/users/${site.github.handle}/repos?per_page=100&type=owner`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio-site", "X-GitHub-Api-Version": "2022-11-28" },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return plain;
    const all = (await res.json()) as GitHubRepo[];
    return openSource.map((r, i) => {
      const g = all.find((x) => !x.fork && x.name.toLowerCase() === r.name.toLowerCase());
      if (!g) return plain[i];
      return { name: g.name, url: g.html_url, description: r.note ?? g.description, language: g.language, stars: g.stargazers_count, pushed: g.pushed_at };
    });
  } catch {
    return plain;
  }
}
