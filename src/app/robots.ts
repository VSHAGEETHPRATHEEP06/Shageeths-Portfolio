import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/*
 * Everyone may crawl everything: there is nothing private on the site, and the page styles,
 * scripts and preview images must stay open so search engines can render the pages and link
 * previews can show the picture.
 *
 * The crawlers below are also named one by one, so it is plain that they are welcome to read,
 * index and cite the site. A crawler named here follows only this list's rule, not the "*" one,
 * so this list must allow everything too. Tokens as published by each company (checked
 * December 2026). /llms.txt has the same facts in plain text.
 */
const CRAWLERS = [
  // search engines
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "YandexBot",
  // answer engines and AI assistants: their search indexes, and fetches a person asked for
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "DuckAssistBot",
  "Amazonbot",
  "Amzn-SearchBot",
  "Amzn-User",
  "meta-externalagent",
  "meta-externalfetcher",
  "MistralAI-User",
  "CCBot",
  // link previews when the site is shared
  "LinkedInBot",
  "Twitterbot",
  "facebookexternalhit",
  "Slackbot-LinkExpanding",
  "Discordbot",
  "WhatsApp",
  "TelegramBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: CRAWLERS, allow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
