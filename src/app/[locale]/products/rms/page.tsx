import { useLocale, useTranslations } from "next-intl";
import type { Metadata } from "next";
import Link from "next/link";
import FeatureCard from "@/components/ui/FeatureCard";
import FAQ from "@/components/ui/FAQ";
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
  return metadataFromHero(locale, "rms");
}

export default function RMSPage() {
  const locale = useLocale();
  const t = useTranslations("rms");
  const how = t.raw("how") as { h2: string; steps: Array<{ n: string; title: string; desc: string }> };
  const engine = t.raw("engine") as { h2: string; features: Array<{ title: string; desc: string }> };
  const ba = t.raw("before_after") as { h2: string; before: string; after: string; rows: Array<{ before: string; after: string }> };
  const pricing = t.raw("pricing") as { h2: string; desc: string; cta: string };
  const faq = t.raw("faq") as Array<{ q: string; a: string }>;

  return (
    <>
      <ProductJsonLd locale={locale} namespace="rms" />
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">{t("hero.eyebrow")}</p>
            <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-6">{t("hero.h1")}</h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">{t("hero.subhead")}</p>
            <div className="flex flex-wrap gap-3">
              <Link href={localePath(locale, "/contact")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{t("hero.cta1")}</Link>
              <Link href={localePath(locale, "/demo")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-default)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] rounded-lg transition-colors">{t("hero.cta2")}</Link>
            </div>
          </div>
          <DashboardMockup variant="rms" />
        </div>
      </section>

      {/* How it works */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">{how.h2}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {how.steps.map((step, i) => (
              <FeatureCard key={i} number={step.n} title={step.title} desc={step.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* Engine features */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">{engine.h2}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {engine.features.map((f, i) => (
              <div key={i} className="p-5 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
                <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">{f.title}</h3>
                <p className="text-xs text-[var(--text-tertiary)]">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">{ba.h2}</h2>
          <div className="max-w-3xl overflow-hidden rounded-xl border border-[var(--border-default)]">
            <div className="grid grid-cols-2 bg-[var(--bg-secondary)]">
              <div className="px-6 py-3 text-xs font-mono uppercase tracking-wider text-[var(--text-tertiary)] border-b border-r border-[var(--border-default)]">{ba.before}</div>
              <div className="px-6 py-3 text-xs font-mono uppercase tracking-wider text-[var(--accent-primary)] border-b border-[var(--border-default)]">{ba.after}</div>
            </div>
            {ba.rows.map((row, i) => (
              <div key={i} className="grid grid-cols-2 border-b border-[var(--border-subtle)] last:border-0">
                <div className="px-6 py-4 text-sm text-[var(--text-tertiary)] border-r border-[var(--border-subtle)]">{row.before}</div>
                <div className="px-6 py-4 text-sm text-[var(--text-secondary)]">{row.after}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6 max-w-2xl">
          <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-4 tracking-tight">{pricing.h2}</h2>
          <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">{pricing.desc}</p>
          <Link href={localePath(locale, "/contact")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{pricing.cta}</Link>
        </div>
      </section>

      <FAQ items={faq} />

      <CTABlock
        headline={locale === "th" ? "ตัดสินใจเรื่องราคาได้เร็วขึ้น ตั้งแต่คืนนี้" : "Real-time revenue decisions, starting tonight"}
        cta1={{ label: locale === "th" ? "คุยเรื่องราคา" : "Get a custom quote", href: "/contact" }}
        cta2={{ label: locale === "th" ? "ขอดูเดโม" : "Book a demo", href: "/demo" }}
      />
    </>
  );
}
