import { useLocale, useTranslations } from "next-intl";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  Cloud,
  DatabaseZap,
  Network,
  RefreshCw,
  ShieldCheck,
  Waypoints,
} from "lucide-react";

import CTABlock from "@/components/ui/CTABlock";
import FeatureCard from "@/components/ui/FeatureCard";
import { localePath } from "@/lib/locale-path";
import { metadataFromHero } from "@/lib/page-metadata";
import ProductJsonLd from "@/components/ProductJsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "channelManager");
}

const featureIcons = [
  <Network key="network" size={18} />,
  <RefreshCw key="refresh" size={18} />,
  <DatabaseZap key="database" size={18} />,
  <Activity key="activity" size={18} />,
  <Waypoints key="waypoints" size={18} />,
  <ShieldCheck key="shield" size={18} />,
];

const highlightedOtas = [
  { name: "Booking.com", logo: "/images/ota-logos/bookingdotcom.svg", note: "Global OTA" },
  { name: "Agoda", logo: "/images/ota-logos/agoda.png", note: "Asia demand" },
  { name: "Expedia", logo: "/images/ota-logos/expedia.svg", note: "Global OTA" },
  { name: "Airbnb", logo: "/images/ota-logos/airbnb.svg", note: "Homes + villas" },
  { name: "Trip.com", logo: "/images/ota-logos/tripdotcom.svg", note: "Asia + global" },
  { name: "Traveloka", logo: "/images/ota-logos/traveloka.png", note: "SEA market" },
  { name: "Hostelworld", logo: "/images/ota-logos/hostelworld.png", note: "Hostels" },
  { name: "Hotelbeds", logo: "/images/ota-logos/hotelbeds.png", note: "B2B bedbank" },
  { name: "Google Hotels", logo: "/images/ota-logos/google.svg", note: "Metasearch" },
  { name: "Klook", logo: "/images/ota-logos/klook.svg", note: "Asia travel" },
];

export default function ChannelManagerPage() {
  const locale = useLocale();
  const t = useTranslations("channelManager");
  const features = t.raw("features") as Array<{ title: string; desc: string }>;
  const integrations = t.raw("integrations") as { h2: string; subhead: string };
  const flow = t.raw("flow") as { h2: string; steps: Array<{ title: string; desc: string }> };
  const stats = t.raw("stats") as Array<{ value: string; label: string }>;
  const cta = t.raw("cta") as { headline: string; cta1: string; cta2: string };

  return (
    <>
      <ProductJsonLd locale={locale} namespace="channelManager" />
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-0 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl pointer-events-none" />
        <div className="relative mx-auto max-w-[1280px] px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="max-w-3xl">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
                {t("hero.eyebrow")}
              </p>
              <h1 className="mb-6 text-5xl font-semibold tracking-tight text-[var(--text-primary)] md:text-6xl">
                {t("hero.h1")}
              </h1>
              <p className="mb-8 max-w-2xl text-lg leading-relaxed text-[var(--text-secondary)] md:text-xl">
                {t("hero.subhead")}
              </p>
              <Link
                href={localePath(locale, "/demo")}
                className="inline-flex items-center rounded-lg bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                {t("hero.cta")}
              </Link>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-white/85 p-5 shadow-xl shadow-indigo-950/10 backdrop-blur">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(79,70,229,0.20),transparent_38%)]" />
              <div className="relative rounded-xl border border-[var(--border-subtle)] bg-white shadow-sm">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Cloud size={17} className="text-[var(--accent-primary)]" />
                    <span className="text-sm font-semibold text-[var(--text-primary)]">Kasto Channel Manager</span>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-700">
                    Live sync
                  </span>
                </div>
                <div className="grid gap-3 p-4">
                  {["Booking.com", "Expedia", "Airbnb", "Agoda", "Trip.com"].map((channel, index) => (
                    <div key={channel} className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-2">
                      <div>
                        <p className="text-sm font-medium text-[var(--text-primary)]">{channel}</p>
                        <p className="text-[11px] text-[var(--text-tertiary)]">
                          {index % 2 === 0 ? "Rates + availability + bookings" : "Restrictions + booking updates"}
                        </p>
                      </div>
                      <span className="rounded-full bg-white px-2 py-1 font-mono text-[10px] text-emerald-700 shadow-sm">
                        synced
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-3 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-[var(--border-subtle)] bg-white/75 px-5 py-4 shadow-sm backdrop-blur">
                <p className="font-mono text-2xl font-semibold text-[var(--text-primary)]">{stat.value}</p>
                <p className="mt-1 text-sm text-[var(--text-tertiary)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
              FEATURED CHANNELS
            </p>
            <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[var(--text-primary)] md:text-4xl">
              {integrations.h2}
            </h2>
            <p className="leading-relaxed text-[var(--text-secondary)]">
              {integrations.subhead}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white p-4 shadow-sm md:p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(79,70,229,0.10),transparent_28%),radial-gradient(circle_at_90%_100%,rgba(6,182,212,0.10),transparent_24%)]" />
            <div className="relative grid grid-cols-2 gap-3 md:grid-cols-5">
              {highlightedOtas.map((ota) => (
                <div
                  key={ota.name}
                  className="group flex min-h-28 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/86 px-4 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/35 hover:shadow-lg hover:shadow-indigo-950/10"
                >
                  <div>
                    <div className="mx-auto mb-3 flex h-12 w-24 items-center justify-center rounded-xl bg-white px-3 shadow-sm ring-1 ring-slate-100 transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={ota.logo}
                        alt={`${ota.name} logo`}
                        width={96}
                        height={40}
                        className="max-h-8 w-auto object-contain"
                      />
                    </div>
                    <p className="text-sm font-semibold leading-tight text-[var(--text-primary)]">
                      {ota.name}
                    </p>
                    <p className="mt-1 text-[11px] text-[var(--text-tertiary)]">{ota.note}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="relative mt-4 rounded-xl border border-dashed border-indigo-200 bg-indigo-50/60 px-4 py-3 text-center text-sm text-[var(--text-secondary)]">
              {locale === "th"
                ? "และยังรองรับ OTA / distribution integrations รวมทั้งหมด 56 รายการ"
                : "Plus 56 total OTA and distribution integrations available in the Kasto stack"}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                desc={feature.desc}
                icon={featureIcons[index]}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1280px] px-6">
          <h2 className="mb-10 max-w-2xl text-3xl font-semibold tracking-tight text-[var(--text-primary)] md:text-4xl">
            {flow.h2}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {flow.steps.map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm">
                <p className="mb-4 font-mono text-sm text-[var(--accent-primary)]">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-2 text-base font-semibold text-[var(--text-primary)]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABlock
        headline={cta.headline}
        cta1={{ label: cta.cta1, href: "/demo" }}
        cta2={{ label: cta.cta2, href: "/contact" }}
      />
    </>
  );
}
