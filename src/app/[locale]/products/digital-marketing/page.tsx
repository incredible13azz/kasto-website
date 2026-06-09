import { useLocale, useTranslations } from "next-intl";
import type { Metadata } from "next";
import Link from "next/link";
import FeatureCard from "@/components/ui/FeatureCard";
import CTABlock from "@/components/ui/CTABlock";
import DashboardMockup from "@/components/ui/DashboardMockup";
import PackageGrid from "@/components/ui/PackageGrid";
import { localePath } from "@/lib/locale-path";
import { getCommercialPackageGroups } from "@/lib/package-data";
import { metadataFromHero } from "@/lib/page-metadata";
import ProductJsonLd from "@/components/ProductJsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "digitalMarketing");
}

export default function DigitalMarketingPage() {
  const locale = useLocale();
  const t = useTranslations("digitalMarketing");
  const services = t.raw("services") as Array<{ title: string; desc: string }>;
  const how = t.raw("howWeWork") as { h2: string; steps: Array<{ phase: string; title: string; desc: string }> };
  const diff = t.raw("different") as { h2: string; points: string[] };
  const pricing = t.raw("pricing") as { h2: string; desc: string; cta: string };
  const packageGroups = getCommercialPackageGroups(locale).filter((group) => group.key !== "ota");
  const sourceNote =
    locale === "th"
      ? "อ้างอิงจากไฟล์ Package Price + Details.xlsx ค่าโปรดักชันสื่อ, ค่าโฆษณา, VAT และการเชื่อมต่อพิเศษอาจคิดแยกตามใบเสนอราคา"
      : "Source: Package Price + Details.xlsx — media production, ad spend, VAT, and special integrations may be quoted separately";

  return (
    <>
      <ProductJsonLd locale={locale} namespace="digitalMarketing" />
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mb-16">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">{t("hero.eyebrow")}</p>
            <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-6">{t("hero.h1")}</h1>
            <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">{t("hero.subhead")}</p>
            <Link href={localePath(locale, "/contact")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{t("hero.cta")}</Link>
          </div>
          <DashboardMockup variant="marketing" />
        </div>
      </section>

      {/* Services */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <FeatureCard key={i} title={s.title} desc={s.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">{how.h2}</h2>
          <div className="relative max-w-3xl">
            {how.steps.map((step, i) => (
              <div key={i} className="flex gap-6 mb-10 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[var(--accent-primary)] flex items-center justify-center text-white font-mono text-xs flex-shrink-0">
                    {i + 1}
                  </div>
                  {i < how.steps.length - 1 && <div className="w-px flex-1 bg-[var(--border-default)] mt-2" />}
                </div>
                <div className="pb-6">
                  <p className="text-xs font-mono text-[var(--text-tertiary)] mb-1">{step.phase}</p>
                  <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{step.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's different */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-8 tracking-tight">{diff.h2}</h2>
          <ul className="space-y-3 max-w-2xl">
            {diff.points.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-[var(--text-secondary)]">
                <span className="text-[var(--success)] mt-0.5 flex-shrink-0">✓</span>
                {p}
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
          <Link href={localePath(locale, "/contact")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{pricing.cta}</Link>
        </div>
      </section>

      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6 space-y-20">
          {packageGroups.map((group, index) => (
            <PackageGrid
              key={group.key}
              eyebrow={group.eyebrow}
              title={group.title}
              description={group.description}
              packages={group.packages}
              sourceNote={
                index === packageGroups.length - 1
                  ? sourceNote
                  : undefined
              }
            />
          ))}
        </div>
      </section>

      <CTABlock
        headline={locale === "th" ? "การตลาดที่ทำให้ห้องพักเต็ม ไม่ใช่แค่รายงานสวย" : "Marketing that fills rooms, not dashboards"}
        cta1={{ label: locale === "th" ? "ตรวจสุขภาพการตลาด" : "Get a marketing audit", href: "/contact" }}
        cta2={{ label: locale === "th" ? "ขอดูเดโม" : "Book a demo", href: "/demo" }}
      />
    </>
  );
}
