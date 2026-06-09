import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import type { Metadata } from "next";
import PricingCard from "@/components/ui/PricingCard";
import PmsPricingSlider from "@/components/ui/PmsPricingSlider";
import FAQ from "@/components/ui/FAQ";
import CTABlock from "@/components/ui/CTABlock";
import PackageGrid from "@/components/ui/PackageGrid";
import { Check, ArrowRight } from "lucide-react";
import { localePath } from "@/lib/locale-path";
import { getCommercialPackageGroups } from "@/lib/package-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing.hero" });
  const title = t("h1");
  const description = t("subhead");
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/pricing`,
      languages: {
        en: "/en/pricing",
        th: "/th/pricing",
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}/pricing`,
      siteName: "Kasto",
      locale,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${title} | Kasto` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default function PricingPage() {
  const locale = useLocale();
  const t = useTranslations("pricing");
  const plans = t.raw("plans") as Array<{
    name: string; rooms: string; price: string; period: string; features: string[]; cta: string; highlight: boolean; badge?: string | null;
  }>;
  const other = t.raw("otherProducts") as { h2: string; items: Array<{ name: string; price: string; href: string }> };
  const comparison = t.raw("comparison") as {
    h2: string;
    feature: string;
    starter: string;
    growth: string;
    enterprise: string;
    features: string[];
  };
  const packageDetails = t.raw("packageDetails") as {
    eyebrow: string;
    h2: string;
    desc: string;
    priceNote: string;
    source: string;
  };
  const cta = t.raw("cta") as { headline: string; primary: string; secondary: string };
  const faq = t.raw("faq") as Array<{ q: string; a: string }>;
  const commercialPackageGroups = getCommercialPackageGroups(locale);

  const comparisonFeatures = [
    { starter: true, growth: true, enterprise: true },
    { starter: true, growth: true, enterprise: true },
    { starter: true, growth: true, enterprise: true },
    { starter: true, growth: true, enterprise: true },
    { starter: true, growth: true, enterprise: true },
    { starter: true, growth: true, enterprise: true },
    { starter: true, growth: true, enterprise: true },
    { starter: true, growth: true, enterprise: true },
    { starter: false, growth: true, enterprise: true },
    { starter: false, growth: true, enterprise: true },
    { starter: false, growth: true, enterprise: true },
    { starter: false, growth: false, enterprise: true },
    { starter: false, growth: false, enterprise: true },
    { starter: false, growth: false, enterprise: true },
    { starter: false, growth: false, enterprise: true },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6 text-center">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">{t("hero.eyebrow")}</p>
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">{t("hero.h1")}</h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto">{t("hero.subhead")}</p>
        </div>
      </section>

      {/* PMS + Channel Manager pricing slider */}
      <section className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <PmsPricingSlider />
        </div>
      </section>

      {/* Feature comparison */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-8">{comparison.h2}</h2>
          <div className="max-w-3xl overflow-hidden rounded-xl border border-[var(--border-default)]">
            <div className="grid grid-cols-4 bg-[var(--bg-secondary)] border-b border-[var(--border-default)]">
              <div className="px-4 py-3 text-xs font-mono text-[var(--text-tertiary)]">{comparison.feature}</div>
              <div className="px-4 py-3 text-xs font-mono text-center text-[var(--text-secondary)]">{comparison.starter}</div>
              <div className="px-4 py-3 text-xs font-mono text-center text-[var(--accent-primary)]">{comparison.growth}</div>
              <div className="px-4 py-3 text-xs font-mono text-center text-[var(--text-secondary)]">{comparison.enterprise}</div>
            </div>
            {comparisonFeatures.map((row, i) => (
              <div key={i} className="grid grid-cols-4 border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--bg-secondary)]/50 transition-colors">
                <div className="px-4 py-3 text-sm text-[var(--text-secondary)]">{comparison.features[i]}</div>
                {[row.starter, row.growth, row.enterprise].map((has, j) => (
                  <div key={j} className="px-4 py-3 flex justify-center items-center">
                    {has ? (
                      <Check size={14} className="text-[var(--success)]" />
                    ) : (
                      <span className="text-[var(--border-default)]">—</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other products strip */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-8">{other.h2}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {other.items.map((item) => (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                className="flex items-center justify-between p-4 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm hover:border-[var(--accent-primary)]/40 hover:bg-[var(--bg-tertiary)] transition-all group"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--text-primary)]">{item.name}</p>
                  <p className="text-xs font-mono text-[var(--text-tertiary)] mt-0.5">{item.price}</p>
                </div>
                <ArrowRight size={14} className="text-[var(--text-tertiary)] group-hover:text-[var(--accent-primary)] transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial package details */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-20">
          <div className="max-w-3xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              {packageDetails.eyebrow}
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
              {packageDetails.h2}
            </h2>
            <p className="mt-4 text-[var(--text-secondary)] leading-relaxed">
              {packageDetails.desc}
            </p>
            <div className="mt-6 inline-block max-w-full rounded-2xl border border-[var(--border-subtle)] bg-white px-4 py-2 font-mono text-xs leading-relaxed text-[var(--text-secondary)] shadow-sm">
              {packageDetails.priceNote}
            </div>
          </div>

          {commercialPackageGroups.map((group) => (
            <PackageGrid
              key={group.key}
              eyebrow={group.eyebrow}
              title={group.title}
              description={group.description}
              packages={group.packages}
            />
          ))}

          <p className="font-mono text-xs text-[var(--text-tertiary)]">
            {packageDetails.source}
          </p>
        </div>
      </section>

      <FAQ items={faq} />

      <CTABlock
        headline={cta.headline}
        cta1={{ label: cta.primary, href: "/contact" }}
        cta2={{ label: cta.secondary, href: "/demo" }}
      />
    </>
  );
}
