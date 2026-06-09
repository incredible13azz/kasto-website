"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { Crown, DoorOpen, FileSpreadsheet } from "lucide-react";
import FeatureCard from "@/components/ui/FeatureCard";
import PricingCard from "@/components/ui/PricingCard";
import FAQ from "@/components/ui/FAQ";
import CTABlock from "@/components/ui/CTABlock";
import DashboardMockup from "@/components/ui/DashboardMockup";
import { localePath } from "@/lib/locale-path";

export default function PMSPage() {
  const locale = useLocale();
  const t = useTranslations("pms");
  const why = t.raw("why") as { h2: string; features: Array<{ title: string; desc: string; body: string }> };
  const keyFeatures = t.raw("keyFeatures") as {
    eyebrow: string;
    h2: string;
    subhead: string;
    items: Array<{
      key: "guest-profile" | "auto-assign" | "tm30";
      title: string;
      desc: string;
      bullets: string[];
      metric: string;
      metricLabel: string;
      badge: string;
    }>;
  };
  const features = t.raw("features") as { h2: string; tabs: Array<{ key: string; label: string; bullets: string[] }> };
  const pricing = t.raw("pricing") as { h2: string; subhead: string; plans: Array<{ name: string; rooms: string; price: string; period: string; cta: string; highlight: boolean }> };
  const migration = t.raw("migration") as { h2: string; points: string[] };
  const faq = t.raw("faq") as Array<{ q: string; a: string }>;

  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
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
              <Link href={localePath(locale, "/demo")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">{t("hero.cta1")}</Link>
              <Link href={localePath(locale, "/demo")} className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-default)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] rounded-lg transition-colors">{t("hero.cta2")}</Link>
            </div>
          </div>
          <DashboardMockup variant="pms" />
        </div>
      </section>

      {/* Why PMS */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">{why.h2}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {why.features.map((f, i) => (
              <FeatureCard key={i} title={f.title} desc={f.desc} body={f.body} />
            ))}
          </div>
        </div>
      </section>

      {/* PMS key feature visuals */}
      <section className="section border-t border-[var(--border-subtle)] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">
              {keyFeatures.eyebrow}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">
              {keyFeatures.h2}
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              {keyFeatures.subhead}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {keyFeatures.items.map((item, index) => (
              <div
                key={item.key}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/10"
              >
                <PMSKeyFeatureVisual featureKey={item.key} badge={item.badge} />
                <div className="p-6">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[var(--accent-primary)]">
                      {item.key === "guest-profile" ? <Crown size={18} /> : item.key === "auto-assign" ? <DoorOpen size={18} /> : <FileSpreadsheet size={18} />}
                    </div>
                    <span className="font-mono text-xs text-[var(--text-tertiary)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)] mb-5">
                    {item.desc}
                  </p>
                  <ul className="space-y-2">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-sm text-[var(--text-tertiary)]">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features detail */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-8 tracking-tight">{features.h2}</h2>
          <div className="flex flex-wrap gap-2 mb-8">
            {features.tabs.map((tab, i) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 rounded-lg text-sm transition-colors ${activeTab === i ? "bg-[var(--accent-primary)] text-white" : "bg-white border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)]"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="p-6 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {features.tabs[activeTab].bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--success)] mt-0.5">✓</span>{b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-3 tracking-tight">{pricing.h2}</h2>
          <p className="text-[var(--text-secondary)] mb-12">{pricing.subhead}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pricing.plans.map((plan) => (
              <PricingCard
                key={plan.name}
                name={plan.name}
                rooms={plan.rooms}
                price={plan.price}
                period={plan.period}
                features={[]}
                cta={plan.cta}
                highlight={plan.highlight}
                ctaHref={plan.name === "Enterprise" ? "/contact" : "/demo"}
              />
            ))}
          </div>
          <p className="text-center text-sm text-[var(--text-tertiary)] mt-6">
            <Link href={localePath(locale, "/pricing")} className="text-[var(--accent-primary)] hover:underline">
              {locale === "th" ? "ดูตารางเปรียบเทียบฟีเจอร์ทั้งหมด →" : "View full feature comparison →"}
            </Link>
          </p>
        </div>
      </section>

      {/* Migration */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] mb-8 tracking-tight">{migration.h2}</h2>
            <ul className="space-y-4">
              {migration.points.map((p, i) => (
                <li key={i} className="flex items-start gap-3 text-[var(--text-secondary)]">
                  <span className="font-mono text-sm text-[var(--accent-primary)] flex-shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FAQ items={faq} />

      <CTABlock
        headline={t("cta.cta1")}
        cta1={{ label: t("cta.cta1"), href: "/demo" }}
        cta2={{ label: t("cta.cta2"), href: "/demo" }}
      />
    </>
  );
}

function PMSKeyFeatureVisual({
  featureKey,
  badge,
}: {
  featureKey: "guest-profile" | "auto-assign" | "tm30";
  badge: string;
}) {
  const visuals = {
    "guest-profile": {
      src: "/images/screenshots/pms-guestprofile.png",
      alt: "Kasto PMS guest profile screen with VIP level, last stay, and lifetime spend",
      position: "object-[52%_22%]",
    },
    "auto-assign": {
      src: "/images/screenshots/pms-autoassignroom.png",
      alt: "Kasto PMS auto room assignment strategy modal",
      position: "object-center",
    },
    tm30: {
      src: "/images/screenshots/pms-tm30.png",
      alt: "Kasto PMS TM30 immigration report screen",
      position: "object-[50%_18%]",
    },
  };
  const visual = visuals[featureKey];

  return (
    <div className="relative h-64 overflow-hidden border-b border-[var(--border-subtle)] bg-slate-50">
      <Image
        src={visual.src}
        alt={visual.alt}
        fill
        sizes="(min-width: 1024px) 33vw, 100vw"
        className={`object-cover ${visual.position} transition-transform duration-500 group-hover:scale-[1.03]`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/12 via-transparent to-white/20" />
      <div className="absolute right-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)] shadow-sm backdrop-blur">
        {badge}
      </div>
    </div>
  );
}
