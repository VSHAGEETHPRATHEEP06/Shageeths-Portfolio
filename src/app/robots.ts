import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/*
 * Everyone may crawl everything. Search and AI crawlers are also named one by one, so answer
 * engines (ChatGPT, Claude, Perplexity, Gemini, Copilot, Apple) can see they are welcome to read
 * and cite the site. /llms.txt has the same facts in plain text.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
  "DuckAssistBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
