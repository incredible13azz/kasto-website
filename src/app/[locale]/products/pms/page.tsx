import type { Metadata } from "next";
import PMSPageClient from "@/components/pages/PMSPageClient";
import ProductJsonLd from "@/components/ProductJsonLd";
import { metadataFromHero } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "pms");
}

export default async function PMSPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <>
      <ProductJsonLd locale={locale} namespace="pms" />
      <PMSPageClient />
    </>
  );
}
