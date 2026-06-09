// Centralized JSON-LD (schema.org) builders.
// Structured data is how AI search engines (ChatGPT, Perplexity, Google AI
// Overviews) and rich results understand who Kasto is and what it sells.

export const SITE_URL = "https://kasto.co";
export const ORG_NAME = "Kasto";
export const ORG_LEGAL_DESCRIPTION =
  "Kasto builds software and strategy for independent hotels in Thailand — a cloud PMS, revenue management (RMS), rate intelligence, booking engine, channel manager, digital marketing, and revenue consulting.";

// Reused by metadata and breadcrumb builders.
export const productPaths = {
  pms: "/products/pms",
  rms: "/products/rms",
  bookingEngine: "/products/booking-engine",
  channelManager: "/products/channel-manager",
  rateInsight: "/products/rate-insight",
  digitalMarketing: "/products/digital-marketing",
  consulting: "/products/consulting",
} as const;

export type ProductNamespace = keyof typeof productPaths;

const productServiceTypes: Record<ProductNamespace, string> = {
  pms: "Hotel Property Management System",
  rms: "Hotel Revenue Management System",
  bookingEngine: "Hotel Direct Booking Engine",
  channelManager: "Hotel Channel Manager",
  rateInsight: "Hotel Rate Intelligence",
  digitalMarketing: "Hotel Digital Marketing",
  consulting: "Hotel Revenue Consulting",
};

const productLabels: Record<ProductNamespace, string> = {
  pms: "Kasto PMS",
  rms: "Kasto RMS",
  bookingEngine: "Kasto Booking Engine",
  channelManager: "Kasto Channel Manager",
  rateInsight: "Kasto Rate Insight",
  digitalMarketing: "Kasto Digital Marketing",
  consulting: "Kasto Consulting",
};

function organizationNode() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG_NAME,
    legalName: ORG_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/opengraph-image`,
    description: ORG_LEGAL_DESCRIPTION,
    email: "phusit@okasto.com",
    telephone: "+66979526154",
    areaServed: { "@type": "Country", name: "Thailand" },
    address: {
      "@type": "PostalAddress",
      streetAddress: "15/4 Moo 5, Bang Rak Yai",
      addressLocality: "Bang Bua Thong",
      addressRegion: "Nonthaburi",
      postalCode: "11110",
      addressCountry: "TH",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "phusit@okasto.com",
      telephone: "+66979526154",
      areaServed: "TH",
      availableLanguage: ["en", "th"],
    },
  };
}

/** Organization + WebSite graph, rendered once site-wide in the locale layout. */
export function siteGraph(locale: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationNode(),
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: ORG_NAME,
        description: ORG_LEGAL_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: locale,
      },
    ],
  };
}

/** Service + Breadcrumb + (optional) FAQPage graph for a product page. */
export function productGraph(args: {
  locale: string;
  namespace: ProductNamespace;
  name: string;
  description: string;
  breadcrumbHome: string;
  breadcrumbProducts: string;
  faq?: Array<{ q: string; a: string }>;
}) {
  const { locale, namespace, name, description, breadcrumbHome, breadcrumbProducts, faq } = args;
  const path = productPaths[namespace];
  const pageUrl = `${SITE_URL}/${locale}${path}`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      name: `${productLabels[namespace]} — ${name}`,
      serviceType: productServiceTypes[namespace],
      description,
      url: pageUrl,
      inLanguage: locale,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: { "@type": "Country", name: "Thailand" },
      audience: { "@type": "Audience", audienceType: "Independent hotels and resorts" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: breadcrumbHome, item: `${SITE_URL}/${locale}` },
        { "@type": "ListItem", position: 2, name: breadcrumbProducts, item: pageUrl },
      ],
    },
  ];

  if (faq && faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
