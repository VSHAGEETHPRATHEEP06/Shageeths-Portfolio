import { about, experience, faq, metacharge, projects, research, site } from "@/content/site";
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
    `- [Experience](${abs("/experience")}): roles, shown as a git log`,
    `- [Research](${abs("/research")}): TRACES, post-quantum defence for vehicle networks`,
    `- [About](${abs("/about")}): background, focus and short answers`,
    `- [Shipping activity](${abs("/shipping")}): public GitHub contributions`,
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
    `Skills: ${site.skills.join(", ")}.`,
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
    ]),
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

export const textResponse = (body: string) =>
  new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
