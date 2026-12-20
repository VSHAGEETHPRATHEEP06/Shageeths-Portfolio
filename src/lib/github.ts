import { cacheLife } from "next/cache";
import { site } from "@/content/site";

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
 * Reads the public contribution calendar from github.com once a day (no token needed).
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
