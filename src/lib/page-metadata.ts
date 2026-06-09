import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type Namespace =
  | "about"
  | "bookingEngine"
  | "channelManager"
  | "consulting"
  | "contact"
  | "customers"
  | "demo"
  | "digitalMarketing"
  | "pms"
  | "pricing"
  | "rateInsight"
  | "rms";

const fallbackDescriptions: Record<Namespace, string> = {
  about: "Meet Kasto and the hotel revenue team behind the platform",
  bookingEngine: "Direct-booking engine for hotels, built to connect with the Kasto stack",
  channelManager: "Kasto hotel channel manager for syncing rates, availability, restrictions, and bookings across 50+ OTAs",
  consulting: "Hotel e-commerce and revenue consulting from the Kasto team",
  contact: "Talk to the Kasto team about PMS, RMS, and hotel revenue — we reply within 1 business day",
  customers: "Hotel customer stories and revenue results from Kasto",
  demo: "Book a Kasto product demo for your hotel",
  digitalMarketing: "Hotel digital marketing, social, SEO, SEM, and website packages",
  pms: "Fast cloud PMS for independent hotels, with guest CRM, front desk tools, reporting, and free migration",
  pricing: "Kasto PMS pricing and commercial service packages for hotels",
  rateInsight: "Hotel competitor rate tracking and pricing intelligence",
  rms: "Real-time revenue management and automated hotel pricing",
};

const namespacePaths: Record<Namespace, string> = {
  about: "/about",
  bookingEngine: "/products/booking-engine",
  channelManager: "/products/channel-manager",
  consulting: "/products/consulting",
  contact: "/contact",
  customers: "/customers",
  demo: "/demo",
  digitalMarketing: "/products/digital-marketing",
  pms: "/products/pms",
  pricing: "/pricing",
  rateInsight: "/products/rate-insight",
  rms: "/products/rms",
};

export async function metadataFromHero(
  locale: string,
  namespace: Namespace,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const title = t.has("hero.h1") ? t("hero.h1") : t("h1");
  const description = t.has("hero.subhead")
    ? t("hero.subhead")
    : fallbackDescriptions[namespace];

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${namespacePaths[namespace]}`,
      languages: {
        en: `/en${namespacePaths[namespace]}`,
        th: `/th${namespacePaths[namespace]}`,
      },
    },
    openGraph: {
      title: `${title} | Kasto`,
      description,
      url: `/${locale}${namespacePaths[namespace]}`,
      siteName: "Kasto",
      locale,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${title} | Kasto` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Kasto`,
      description,
      images: ["/opengraph-image"],
    },
  };
}
