import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

/**
 * Pages on previews stay crawlable on purpose: crawlers must be able to read the noindex header.
 * Googlebot, Bingbot, Applebot and other search engines fall under "*". AI search and answer crawlers are allowed by name. Model-training crawlers are blocked until the client decides.
 */
// /thank-you/ is not listed: it carries a noindex tag, and crawlers can only obey a tag they are allowed to read.
const PRIVATE = ["/api/"];
const AI_SEARCH = ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User"];
const AI_TRAINING = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot", "Meta-ExternalAgent", "Bytespider"];

export default function robots(): MetadataRoute.Robots {
  const training = process.env.ALLOW_AI_TRAINING === "true";
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: AI_SEARCH, allow: "/", disallow: PRIVATE },
      { userAgent: AI_TRAINING, ...(training ? { allow: "/", disallow: PRIVATE } : { disallow: "/" }) },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
