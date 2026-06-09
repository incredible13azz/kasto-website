"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";

type FooterLink = {
  label: string;
  href?: string;
};

function KastoLogo() {
  return (
    <span className="font-mono text-base font-semibold">
      <span className="text-[var(--accent-primary)]">&lt;</span>
      <span className="text-[var(--text-primary)]">kasto</span>
      <span className="text-[var(--accent-primary)]">/&gt;</span>
    </span>
  );
}

export default function Footer() {
  const t = useTranslations("footer");
  const pathname = usePathname();
  const router = useRouter();

  const locale = pathname.startsWith("/th") ? "th" : "en";
  const lp = (path: string) => `/${locale}${path}`;

  function toggleLocale() {
    const other = locale === "en" ? "th" : "en";
    const stripped = pathname.replace(/^\/(en|th)/, "");
    router.push(`/${other}${stripped || "/"}`);
  }

  const year = new Date().getFullYear();

  const columns: Array<{ label: string; links: FooterLink[] }> = [
    {
      label: t("product"),
      links: [
        { label: t("links.pms"), href: lp("/products/pms") },
        { label: t("links.rms"), href: lp("/products/rms") },
        { label: t("links.bookingEngine"), href: lp("/products/booking-engine") },
        { label: t("links.channelManager"), href: lp("/products/channel-manager") },
        { label: t("links.rateInsight"), href: lp("/products/rate-insight") },
        { label: t("links.digitalMarketing"), href: lp("/products/digital-marketing") },
        { label: t("links.consulting"), href: lp("/products/consulting") },
      ],
    },
    {
      label: t("company"),
      links: [
        { label: t("links.about"), href: lp("/about") },
        { label: t("links.customers"), href: lp("/customers") },
        { label: t("links.careers"), href: lp("/about") },
        { label: t("links.contact"), href: lp("/contact") },
      ],
    },
    {
      label: t("resources"),
      links: [
        { label: t("links.blog") },
        { label: t("links.guides") },
        { label: t("links.helpCenter") },
        { label: t("links.apiDocs") },
      ],
    },
    {
      label: t("legal"),
      links: [
        { label: t("links.terms") },
        { label: t("links.privacy") },
        { label: t("links.dpa") },
        { label: t("links.status") },
      ],
    },
  ];

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {columns.map((col) => (
            <div key={col.label}>
              <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-tertiary)] mb-4">
                {col.label}
              </div>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={`${col.label}-${link.label}`}>
                    {link.href ? (
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <span className="cursor-not-allowed text-sm text-[var(--text-tertiary)]">
                        {link.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <KastoLogo />
            <span className="text-xs text-[var(--text-tertiary)]">
              {t("copyright")} © {year}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Locale toggle */}
            <button
              onClick={toggleLocale}
              className="text-xs font-mono px-2.5 py-1 border border-[var(--border-default)] rounded text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:border-[var(--border-subtle)] transition-colors"
            >
              {locale === "en" ? "TH" : "EN"}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
