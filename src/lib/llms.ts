import { about, caseStudies, decisions, experience, faq, metacharge, openSource, projects, research, site, stack } from "@/content/site";
import { diagrams } from "@/content/diagrams";
import { abs } from "./seo";

/*
 * Plain-text summaries of the site for language models and answer engines, in the llms.txt
 * format (https://llmstxt.org): /llms.txt is the short index, /llms-full.txt has everything.
 * Built from src/content/site.ts, so they say exactly what the site says.
 */

const facts = () => [
  `- Name: ${site.name} (full name ${site.legalName})`,
  `- Role: ${site.role}; founder and lead software engineer of ${site.company} (${site.companyUrl}); part-time software engineer at DreamX Tech`,
  `- Location: ${site.location} (${site.timezone})`,
  `- Education: B.Sc. Computer Engineering, ${site.university.name} (2022 – 2026), results pending, GPA 3.34`,
  `- Focus: backend engineering, security and applied AI`,
  `- Contact: ${site.email} · GitHub ${site.github.url} · LinkedIn ${site.linkedin.url}`,
  `- CV (PDF): ${abs(site.cvPath)}`,
];

export function llmsIndex(): string {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    ...facts(),
    "",
    "## Projects",
    "",
    ...projects.map((p) => `- [${p.title}](${abs(`/work/${p.slug}`)}): ${p.category}. ${p.status}, ${p.year}. ${p.summary}`),
    "",
    "## Pages",
    "",
    `- [Home](${site.url}): every section on one page`,
    `- [Shipping activity](${abs("/shipping")}): GitHub contributions and public repositories`,
    `- [Experience](${abs("/experience")}): roles, shown as a git log`,
    `- [Stack](${abs("/stack")}): technical skills by area`,
    `- [Research](${abs("/research")}): TRACES, post-quantum defence for vehicle networks`,
    `- [Engineering decisions](${abs("/decisions")}): TruckETA's ${decisions.items.length} architecture decision records`,
    `- [About](${abs("/about")}): background, focus and short answers`,
    `- [Contact](${abs("/contact")}): email, GitHub, LinkedIn and CV`,
    "",
    "## Optional",
    "",
    `- [Full details](${abs("/llms-full.txt")}): experience, every project's details, research results and answers`,
    `- [CV](${abs(site.cvPath)}): PDF`,
    "",
  ].join("\n");
}

export function llmsFull(): string {
  return [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    ...facts(),
    "",
    "## About",
    "",
    about.text,
    "",
    `Now: ${about.now.join("; ")}.`,
    "",
    "## Stack",
    "",
    ...stack.map((g) => `- ${g.area}: ${g.items.join(", ")}`),
    "",
    "## Experience",
    "",
    ...experience.flatMap((e) => [`### ${e.title}, ${e.where} (${e.when})`, "", ...e.details.map((d) => `- ${d}`), ""]),
    "## Projects",
    "",
    ...projects.flatMap((p) => [
      `### ${p.title}`,
      "",
      `${p.category} · ${p.status} · ${p.year} · ${abs(`/work/${p.slug}`)}`,
      "",
      p.summary,
      "",
      ...p.points.map((pt) => `- ${pt}`),
      ...(p.slug === "metacharge" ? metacharge.facts.map(([k, v]) => `- ${k}: ${v}`) : []),
      "",
      `Stack: ${p.stack.join(", ")}.`,
      ...(p.links.length ? ["", `Links: ${p.links.map((l) => l.href).join(", ")}`] : []),
      "",
      ...caseStudy(p.slug),
    ]),
    `## Engineering decisions (TruckETA, ${decisions.repo})`,
    "",
    ...decisions.items.map(([num, file, title, line]) => `- ADR ${num}, ${title}: ${line} (${decisions.base}${num}-${file}.md)`),
    "",
    "## Public repositories",
    "",
    ...openSource.map((r) => `- ${site.github.url}/${r.name}${r.note ? `: ${r.note}` : ""}`),
    "",
    "## Research",
    "",
    `### ${research.title}`,
    "",
    research.text,
    "",
    ...research.report.map(([k, v]) => `- ${k}: ${v}`),
    "",
    `### ${research.v2i.title}`,
    "",
    research.v2i.text,
    "",
    ...research.v2i.bench.map(([k, v]) => `- ${k}: ${v}`),
    "",
    "## Questions and answers",
    "",
    ...faq.flatMap(([q, a]) => [`### ${q}`, "", a, ""]),
  ].join("\n");
}

/** A project's case study as Markdown, or nothing. */
function caseStudy(slug: string): string[] {
  const c = caseStudies[slug];
  if (!c) return [];
  const list = (title: string, items: string[]) => [`#### ${title}`, "", ...items.map((i) => `- ${i}`), ""];
  return [
    "#### Case study: the problem",
    "",
    c.problem,
    "",
    ...list("Constraints", c.constraints),
    ...list("Approach", c.approach),
    ...list("Trade-offs", c.tradeoffs),
    ...list("Result", c.result),
    ...list(`Architecture: ${diagrams[c.diagram].title}`, [...diagrams[c.diagram].steps.map((t, i) => `${i + 1}. ${t}`), diagrams[c.diagram].note ?? ""].filter(Boolean)),
  ];
}

export const textResponse = (body: string) =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
