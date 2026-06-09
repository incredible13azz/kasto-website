import { useLocale, useTranslations } from "next-intl";
import type { Metadata } from "next";
import Link from "next/link";
import FeatureCard from "@/components/ui/FeatureCard";
import MetricStrip from "@/components/ui/MetricStrip";
import FAQ from "@/components/ui/FAQ";
import CTABlock from "@/components/ui/CTABlock";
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
  return metadataFromHero(locale, "consulting");
}

export default function ConsultingPage() {
  const locale = useLocale();
  const t = useTranslations("consulting");
  const services = t.raw("services") as Array<{ title: string; desc: string }>;
  const metrics = t.raw("metrics") as Array<{ value: string; label: string }>;
  const tiers = t.raw("tiers") as Array<{ name: string; desc: string; price: string; cta: string }>;
  const faq = t.raw("faq") as Array<{ q: string; a: string }>;
  const otaPackageGroup = getCommercialPackageGroups(locale).find((group) => group.key === "ota");
  const sourceNote =
    locale === "th"
      ? "อ้างอิงจากไฟล์ Package Price + Details.xlsx ค่าคอมมิชชันและราคาต่อ room key ขึ้นอยู่กับแพ็กเกจที่เลือก"
      : "Source: Package Price + Details.xlsx — commission fees and per-room key pricing depend on the selected package";

  return (
    <>
      <ProductJsonLd locale={locale} namespace="consulting" />
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">{t("hero.eyebrow")}</p>
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-6">{t("hero.h1")}</h1>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed mb-8">{t("hero.subhead")}</p>
          <Link href={localePath(locale, "/contact")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{t("hero.cta")}</Link>
        </div>
      </section>

      {/* The pitch */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <blockquote className="max-w-3xl text-xl md:text-2xl text-[var(--text-secondary)] leading-relaxed border-l-2 border-[var(--accent-primary)] pl-6">
            {t("pitch")}
          </blockquote>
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

      {/* Metrics */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <MetricStrip metrics={metrics} />
        </div>
      </section>

      {/* Engagement tiers */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">
            {locale === "th" ? "รูปแบบการทำงาน" : "How we engage"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tiers.map((tier, i) => (
              <div key={i} className={`p-6 rounded-xl border ${i === 1 ? "border-[var(--accent-primary)]/50 bg-[var(--bg-secondary)] shadow-lg shadow-indigo-500/10" : "border-[var(--border-default)] bg-[var(--bg-secondary)]"}`}>
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-2">{tier.name}</p>
                <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">{tier.desc}</p>
                <p className="font-mono text-xl font-semibold text-[var(--text-primary)] mb-6">{tier.price}</p>
                <Link href={localePath(locale, "/contact")} className={`block text-center py-2.5 rounded-lg text-sm font-medium transition-colors ${i === 1 ? "bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)]" : "border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"}`}>{tier.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          {otaPackageGroup && (
            <PackageGrid
              eyebrow={otaPackageGroup.eyebrow}
              title={otaPackageGroup.title}
              description={otaPackageGroup.description}
              packages={otaPackageGroup.packages}
              sourceNote={sourceNote}
            />
          )}
        </div>
      </section>

      <FAQ items={faq} />

      <CTABlock
        headline={locale === "th" ? "เราไม่ได้แค่ขายเครื่องมือ แต่ช่วยขยับรายได้โรงแรมจริง" : "We don't just sell tools, we run your revenue"}
        cta1={{ label: locale === "th" ? "นัดคุยกลยุทธ์" : "Book a strategy call", href: "/contact" }}
        cta2={{ label: locale === "th" ? "ดูระบบซอฟต์แวร์" : "Learn about the software", href: "/products/pms" }}
      />
    </>
  );
}
