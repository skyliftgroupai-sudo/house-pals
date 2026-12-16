import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

/**
 * Pages on previews stay crawlable on purpose: crawlers must be able to read the noindex header.
 * Search and answer crawlers are allowed. Model-training crawlers are blocked until the client decides.
 */
const PRIVATE = ["/api/", "/thank-you/"];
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
