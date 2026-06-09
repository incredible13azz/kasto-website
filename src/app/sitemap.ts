import type { MetadataRoute } from "next";

const baseUrl = "https://kasto.co";
const locales = ["en", "th"] as const;
const routes = [
  "",
  "/about",
  "/contact",
  "/customers",
  "/demo",
  "/pricing",
  "/products/booking-engine",
  "/products/channel-manager",
  "/products/consulting",
  "/products/digital-marketing",
  "/products/pms",
  "/products/rate-insight",
  "/products/rms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : route === "/pricing" || route.startsWith("/products") ? 0.8 : 0.6,
      alternates: {
        languages: {
          en: `${baseUrl}/en${route}`,
          th: `${baseUrl}/th${route}`,
        },
      },
    })),
  );
}
