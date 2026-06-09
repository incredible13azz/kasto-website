import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import TestimonialCard from "@/components/ui/TestimonialCard";
import CTABlock from "@/components/ui/CTABlock";
import LogoWall from "@/components/ui/LogoWall";
import PortfolioShowcase from "@/components/ui/PortfolioShowcase";
import { metadataFromHero } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "customers");
}

export default function CustomersPage() {
  const t = useTranslations("customers");
  const caseStudies = t.raw("caseStudies") as Array<{ name: string; location: string; rooms: number; metric: string; type: string }>;
  const caseStudiesHeading = t("caseStudiesHeading");
  const testimonials = t.raw("testimonials") as Array<{ quote: string; name: string; role?: string; property: string }>;
  const cta = t.raw("cta") as { text: string; btn: string };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">{t("hero.h1")}</h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">{t("hero.subhead")}</p>
        </div>
      </section>

      {/* Logo wall */}
      <section className="border-y border-[var(--border-subtle)] py-8">
        <div className="max-w-[1280px] mx-auto px-6">
          <LogoWall />
        </div>
      </section>

      {/* Case studies */}
      <section className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-8">{caseStudiesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {caseStudies.map((c, i) => (
              <div key={i} className="group p-6 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm hover:border-[var(--accent-primary)]/40 transition-all">
                {/* Hotel image placeholder */}
                <div className="w-full h-36 bg-[var(--bg-tertiary)] rounded-lg mb-4 flex items-center justify-center">
                  <span className="font-mono text-xs text-[var(--text-tertiary)]">{c.type}</span>
                </div>
                <p className="text-xs font-mono text-[var(--text-tertiary)] mb-1">{c.location} · {c.rooms} rooms</p>
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-3">{c.name}</h3>
                <p className="font-mono text-sm text-[var(--success)]">{c.metric}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-8">{t("testimonialsHeading")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {testimonials.map((item, i) => (
              <TestimonialCard key={i} quote={item.quote} name={item.name} role={item.role} property={item.property} />
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio showcase */}
      <PortfolioShowcase />

      <CTABlock
        headline={cta.text}
        cta1={{ label: cta.btn, href: "/demo" }}
      />
    </>
  );
}
