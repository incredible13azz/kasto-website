import { useLocale, useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BadgeDollarSign,
  BarChart3,
  Building2,
  Megaphone,
  Network,
  Search,
  ShoppingCart,
} from "lucide-react";

import ProductCard from "@/components/ui/ProductCard";
import MetricStrip from "@/components/ui/MetricStrip";
import CTABlock from "@/components/ui/CTABlock";
import LogoWall from "@/components/ui/LogoWall";
import TestimonialCard from "@/components/ui/TestimonialCard";
import ArchitectureDiagram from "@/components/home/ArchitectureDiagram";
import ProductShowcase from "@/components/home/ProductShowcase";
import DashboardMockup from "@/components/ui/DashboardMockup";
import PortfolioShowcase from "@/components/ui/PortfolioShowcase";
import { localePath } from "@/lib/locale-path";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const title =
    locale === "th"
      ? "Kasto — ระบบบริหารรายได้และการขายออนไลน์สำหรับโรงแรม"
      : "Kasto — The Hotel Operating System";
  const description = t("hero.subhead");
  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        th: "/th",
      },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: "Kasto",
      locale,
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

const productIcons: Record<string, React.ReactNode> = {
  pms: <Building2 size={18} />,
  rms: <BarChart3 size={18} />,
  "booking-engine": <ShoppingCart size={18} />,
  "channel-manager": <Network size={18} />,
  "rate-insight": <Search size={18} />,
  "digital-marketing": <Megaphone size={18} />,
  consulting: <BadgeDollarSign size={18} />,
};

export default function HomePage() {
  return <HomePageContent />;
}

function HomePageContent() {
  const locale = useLocale();
  const t = useTranslations("home");
  const tCommon = useTranslations("common");
  const products = t.raw("products") as Array<{
    slug: string;
    name: string;
    tagline: string;
    bullets: string[];
    soon?: boolean;
  }>;
  const metrics = t.raw("metrics") as Array<{ value: string; label: string; unit: string }>;
  const showcase = t.raw("showcase") as { eyebrow: string; h2: string; subhead: string };

  const softwareProducts = products.filter((p) => p.slug !== "consulting");
  const consulting = products.find((p) => p.slug === "consulting");

  return (
    <>
      {/* Section 1 — Hero */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-[-12rem] top-28 hidden h-[30rem] w-[30rem] rounded-full bg-indigo-500/10 blur-3xl lg:block pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr]">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">
                {t("hero.eyebrow")}
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[var(--text-primary)] tracking-tight leading-[1.1] mb-6">
                {t("hero.h1")}
              </h1>
              <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">
                {t("hero.subhead")}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={localePath(locale, "/demo")}
                  className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors"
                >
                  {t("hero.cta1")}
                </Link>
                <Link
                  href="#suite"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-default)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] rounded-lg transition-colors"
                >
                  {t("hero.cta2")} →
                </Link>
              </div>

              <div className="mt-8 grid max-w-xl grid-cols-3 gap-2">
                {metrics.map((metric) => (
                  <div
                    key={metric.value}
                    className="rounded-xl border border-[var(--border-subtle)] bg-white/65 px-3 py-3 backdrop-blur"
                  >
                    <p className="font-mono text-lg font-semibold text-[var(--text-primary)]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-[var(--text-tertiary)]">
                      {metric.unit}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Hero visual */}
            <div className="lg:pt-8">
              <DashboardMockup
                variant="pms"
                autoCycle
                showSwitcher
                featured
                className="max-w-4xl lg:max-w-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — Trust strip */}
      <section className="border-y border-[var(--border-subtle)] py-6">
        <div className="max-w-[1280px] mx-auto px-6">
          <p className="text-center text-xs font-mono uppercase tracking-wider text-[var(--text-tertiary)] mb-6">
            {t("trust.text")}
          </p>
          <LogoWall />
        </div>
      </section>

      {/* Section 3 — Product suite */}
      <section id="suite" className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-16">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-3">
              {t("suite.eyebrow")}
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">
              {t("suite.h2")}
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              {t("suite.subhead")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {softwareProducts.map((p) => (
              <ProductCard
                key={p.slug}
                name={p.name}
                tagline={p.tagline}
                bullets={p.bullets}
                href={`/products/${p.slug}`}
                icon={productIcons[p.slug]}
                soon={p.soon}
                learnMore={tCommon("learnMore")}
              />
            ))}
          </div>

          {/* Services band — consulting is a service, not software, so it gets its own full-width row */}
          {consulting && (
            <div className="group relative mt-4 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-secondary)] to-white p-6 shadow-sm transition-all duration-300 hover:border-[var(--accent-primary)]/35 hover:shadow-2xl hover:shadow-indigo-950/10 md:p-8">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
              <div className="relative grid gap-8 md:grid-cols-[1.05fr_1.5fr] md:items-center md:gap-12">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white text-[var(--accent-primary)] shadow-sm">
                      {productIcons.consulting}
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-primary)]">
                      {t("suite.servicesLabel")}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] tracking-tight md:text-2xl">
                    {consulting.name}
                  </h3>
                  <p className="mt-2 max-w-md text-[var(--text-secondary)] leading-relaxed">
                    {consulting.tagline}
                  </p>
                  <Link
                    href={localePath(locale, "/products/consulting")}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    {tCommon("learnMore")} →
                  </Link>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {consulting.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-white px-4 py-3 text-sm leading-snug text-[var(--text-secondary)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent-primary)]/70" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section 4 — Architecture diagram */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-3">
              {showcase.eyebrow}
            </p>
            <h2 className="text-3xl md:text-5xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">
              {showcase.h2}
            </h2>
            <p className="text-[var(--text-secondary)] max-w-2xl mx-auto">
              {showcase.subhead}
            </p>
          </div>
          <ProductShowcase />
        </div>
      </section>

      {/* Section 5 — Architecture diagram */}
      <ArchitectureDiagram />

      {/* Section 6 — Proof */}
      <section className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <MetricStrip metrics={metrics} />

          <div className="mt-12 max-w-2xl mx-auto">
            <TestimonialCard
              quote={t("proof.quote")}
              name={t("proof.name")}
              role={t("proof.role")}
              property={t("proof.property")}
            />
          </div>
        </div>
      </section>

      {/* Section 7 — Who it's for */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] text-center mb-12 tracking-tight">
            {t("segments.h2")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-8 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] mb-3">
                {t("segments.small.title")}
              </p>
              <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                {t("segments.small.desc")}
              </p>
              <Link
                href={localePath(locale, "/pricing")}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                {t("segments.small.cta")} →
              </Link>
            </div>

            <div className="p-8 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)] mb-3">
                {t("segments.large.title")}
              </p>
              <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                {t("segments.large.desc")}
              </p>
              <Link
                href={localePath(locale, "/contact")}
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                {t("segments.large.cta")} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8 — Portfolio */}
      <PortfolioShowcase />

      {/* Section 9 — CTA block */}
      <CTABlock
        headline={t("cta.headline")}
        cta1={{ label: t("cta.cta1"), href: "/demo" }}
        cta2={{ label: t("cta.cta2"), href: "/contact" }}
      />
    </>
  );
}
