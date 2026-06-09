import { getTranslations } from "next-intl/server";
import JsonLd from "./JsonLd";
import { productGraph, type ProductNamespace } from "@/lib/structured-data";

// Async server component: builds Service + Breadcrumb + FAQPage schema for a
// product page from its translation namespace. Drop one line into each page.
export default async function ProductJsonLd({
  locale,
  namespace,
}: {
  locale: string;
  namespace: ProductNamespace;
}) {
  const t = await getTranslations({ locale, namespace });
  const tNav = await getTranslations({ locale, namespace: "nav" });

  const name = t.has("hero.h1") ? t("hero.h1") : t("h1");
  const description = t.has("hero.subhead")
    ? t("hero.subhead")
    : t.has("subhead")
      ? t("subhead")
      : "";
  const faq = t.has("faq") ? (t.raw("faq") as Array<{ q: string; a: string }>) : undefined;

  const breadcrumbHome = locale === "th" ? "หน้าแรก" : "Home";
  const breadcrumbProducts = tNav.has("products") ? tNav("products") : "Products";

  return (
    <JsonLd
      data={productGraph({
        locale,
        namespace,
        name,
        description,
        breadcrumbHome,
        breadcrumbProducts,
        faq,
      })}
    />
  );
}
