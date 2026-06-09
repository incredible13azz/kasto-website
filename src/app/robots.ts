import type { MetadataRoute } from "next";

// Allow all standard crawlers and explicitly welcome AI search/answer engines
// so Kasto can surface in ChatGPT, Perplexity, Gemini, and Google AI Overviews.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      {
        userAgent: [
          "GPTBot",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Extended",
          "Applebot-Extended",
          "Bingbot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://kasto.co/sitemap.xml",
    host: "https://kasto.co",
  };
}
