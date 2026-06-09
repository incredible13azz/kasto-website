import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kasto — The Hotel Operating System",
    short_name: "Kasto",
    description:
      "Software and strategy for independent hotels in Thailand — PMS, RMS, Rate Insight, Channel Manager, Digital Marketing, and revenue consulting.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#4F46E5",
    lang: "en",
    categories: ["business", "productivity"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
    ],
  };
}
