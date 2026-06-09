import { useLocale, useTranslations } from "next-intl";
import type { Metadata } from "next";
import Link from "next/link";
import FeatureCard from "@/components/ui/FeatureCard";
import CTABlock from "@/components/ui/CTABlock";
import DashboardMockup from "@/components/ui/DashboardMockup";
import { localePath } from "@/lib/locale-path";
import { metadataFromHero } from "@/lib/page-metadata";
import ProductJsonLd from "@/components/ProductJsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "rateInsight");
}

export default function RateInsightPage() {
  const locale = useLocale();
  const t = useTranslations("rateInsight");
  const features = t.raw("features") as Array<{ title: string; desc: string }>;
  const who = t.raw("who") as { h2: string; items: string[] };
  const pricing = t.raw("pricing") as { h2: string; desc: string; cta: string };

  return (
    <>
      <ProductJsonLd locale={locale} namespace="rateInsight" />
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">{t("hero.eyebrow")}</p>
            <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-6">{t("hero.h1")}</h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">{t("hero.subhead")}</p>
            <Link href={localePath(locale, "/demo")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{t("hero.cta")}</Link>
          </div>
          <DashboardMockup variant="rate-insight" />
        </div>
      </section>

      {/* Features */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <FeatureCard key={i} title={f.title} desc={f.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-8 tracking-tight">{who.h2}</h2>
          <ul className="space-y-3 max-w-xl">
            {who.items.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-[var(--text-secondary)]">
                <span className="text-[var(--accent-primary)] mt-0.5 flex-shrink-0">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6 max-w-2xl">
          <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-4 tracking-tight">{pricing.h2}</h2>
          <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">{pricing.desc}</p>
          <Link href={localePath(locale, "/demo")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{pricing.cta}</Link>
        </div>
      </section>

      <CTABlock
        headline="Know what your competitors are charging before they move"
        cta1={{ label: "Try free for 14 days", href: "/demo" }}
      />
    </>
  );
}
