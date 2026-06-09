import { useLocale, useTranslations } from "next-intl";
import type { Metadata } from "next";
import Link from "next/link";
import ComingSoonPill from "@/components/ui/ComingSoonPill";
import EmailCapture from "@/components/ui/EmailCapture";
import { localePath } from "@/lib/locale-path";
import { metadataFromHero } from "@/lib/page-metadata";
import ProductJsonLd from "@/components/ProductJsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "bookingEngine");
}

export default function BookingEnginePage() {
  const locale = useLocale();
  const t = useTranslations("bookingEngine");

  return (
    <>
      <ProductJsonLd locale={locale} namespace="bookingEngine" />
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none opacity-60" />

      <div className="relative max-w-[1280px] mx-auto px-6 py-24">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">{t("eyebrow")}</p>
          <div className="flex justify-center mb-6">
            <ComingSoonPill label={t("status")} />
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight mb-6">
            {t("h1")}
          </h1>

          <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-12">{t("subhead")}</p>

          {/* Blurred mockup placeholder */}
          <div className="relative mb-12 mx-auto max-w-sm">
            <div className="blur-sm opacity-40 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm p-6 text-left">
              <div className="space-y-3">
                <div className="h-4 bg-[var(--bg-tertiary)] rounded w-3/4" />
                <div className="h-8 bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20 rounded" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-8 bg-[var(--bg-tertiary)] rounded" />
                  <div className="h-8 bg-[var(--bg-tertiary)] rounded" />
                </div>
                <div className="h-10 bg-[var(--accent-primary)] rounded" />
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-mono text-[var(--text-tertiary)] border border-[var(--border-default)] bg-[var(--bg-secondary)] px-3 py-1 rounded">
                PREVIEW
              </span>
            </div>
          </div>

          <EmailCapture
            label={t("capture")}
            placeholder={t("capturePlaceholder")}
            buttonLabel={t("captureBtn")}
          />

          <p className="mt-8 text-sm text-[var(--text-tertiary)]">
            {t("consulting")}{" "}
            <Link href={localePath(locale, "/products/consulting")} className="text-[var(--accent-primary)] hover:underline">
              {locale === "th" ? "ดูรายละเอียดเพิ่มเติม" : "Learn more"} →
            </Link>
          </p>
        </div>
      </div>
      </section>
    </>
  );
}
