"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  BadgeDollarSign,
  BarChart3,
  Building2,
  ChevronDown,
  Megaphone,
  Menu,
  Network,
  Search,
  ShoppingCart,
  X,
} from "lucide-react";

const products = [
  { key: "pms", href: "/products/pms", icon: Building2 },
  { key: "rms", href: "/products/rms", icon: BarChart3 },
  { key: "bookingEngine", href: "/products/booking-engine", icon: ShoppingCart, soon: true },
  { key: "channelManager", href: "/products/channel-manager", icon: Network },
  { key: "rateInsight", href: "/products/rate-insight", icon: Search },
  { key: "digitalMarketing", href: "/products/digital-marketing", icon: Megaphone },
  { key: "consulting", href: "/products/consulting", icon: BadgeDollarSign },
];

function KastoLogo() {
  return (
    <span className="font-mono text-lg font-semibold tracking-tight">
      <span className="text-[var(--accent-primary)]">&lt;</span>
      <span className="text-[var(--text-primary)]">kasto</span>
      <span className="text-[var(--accent-primary)]">/&gt;</span>
    </span>
  );
}

interface NavProps {
  locale: string;
}

export default function Nav({ locale }: NavProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const localePath = (path: string) => `/${locale}${path}`;

  function toggleLocale() {
    const other = locale === "en" ? "th" : "en";
    const stripped = pathname.replace(/^\/(en|th)/, "");
    router.push(`/${other}${stripped || "/"}`);
  }

  function openMegaMenu() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }

  function scheduleMegaClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 220);
  }

  function handleMegaBlur(event: React.FocusEvent<HTMLDivElement>) {
    if (megaRef.current?.contains(event.relatedTarget as Node | null)) return;
    scheduleMegaClose();
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href={localePath("/")} className="flex-shrink-0">
          <KastoLogo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {/* Products dropdown */}
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleMegaClose}
            onFocus={openMegaMenu}
            onBlur={handleMegaBlur}
            onKeyDown={(event) => {
              if (event.key === "Escape") setMegaOpen(false);
            }}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              className="flex items-center gap-1 px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-md hover:bg-[var(--bg-secondary)]"
              onClick={() => openMegaMenu()}
            >
              {t("products")}
              <ChevronDown
                size={14}
                className={`transition-transform ${megaOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Mega menu */}
            {megaOpen && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 w-[640px] pt-2 z-[60]"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleMegaClose}
              >
                <div className="bg-white border border-[var(--border-subtle)] rounded-xl shadow-xl shadow-slate-200/50 p-4 grid grid-cols-2 gap-1">
                  {products.map((p) => {
                    const menu = t.raw("products_menu") as Record<string, { name: string; desc: string; soon?: boolean }>;
                    const item = menu[p.key];
                    const Icon = p.icon;
                    return (
                      <Link
                        key={p.key}
                        href={localePath(p.href)}
                        className="flex items-start gap-3 p-3 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors group"
                        onClick={() => setMegaOpen(false)}
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-md bg-indigo-50 flex items-center justify-center text-sm">
                          <Icon size={16} className="text-[var(--accent-primary)]" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                              {item?.name}
                            </span>
                            {p.soon && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-default)] font-mono">
                                Soon
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-[var(--text-tertiary)] mt-0.5 leading-snug">
                            {item?.desc}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {[
            { label: t("pricing"), href: "/pricing" },
            { label: t("customers"), href: "/customers" },
            { label: "Academy", href: "/academy" },
            { label: t("about"), href: "/about" },
          ].map((item) => (
            <Link
              key={item.href}
              href={localePath(item.href)}
              className="px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors rounded-md hover:bg-[var(--bg-secondary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-2">
          {/* Locale toggle */}
          <button
            onClick={toggleLocale}
            className="px-2.5 py-1 text-xs font-mono text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] border border-[var(--border-default)] rounded-md hover:border-[var(--border-subtle)] transition-colors"
          >
            {locale === "en" ? "TH" : "EN"}
          </button>

          <a
            href="https://app.kasto.co"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            {t("signIn")}
          </a>

          <Link
            href={localePath("/demo")}
            className="px-4 py-1.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors"
          >
            {t("bookDemo")}
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-[var(--text-secondary)]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[var(--bg-secondary)] border-b border-[var(--border-default)] px-6 py-4 space-y-1">
          <div className="text-xs font-mono uppercase tracking-wider text-[var(--text-tertiary)] px-2 py-1">
            {t("products")}
          </div>
          {products.map((p) => {
            const menu = t.raw("products_menu") as Record<string, { name: string; soon?: boolean }>;
            const item = menu[p.key];
            return (
              <Link
                key={p.key}
                href={localePath(p.href)}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
              >
                <span className="text-sm text-[var(--text-primary)]">{item?.name}</span>
                <div className="flex items-center gap-2">
                  {p.soon && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-default)] font-mono">
                      Soon
                    </span>
                  )}
                  <ArrowRight size={14} className="text-[var(--text-tertiary)]" />
                </div>
              </Link>
            );
          })}

          <div className="h-px bg-[var(--border-subtle)] my-2" />

          {[
            { label: t("pricing"), href: "/pricing" },
            { label: t("customers"), href: "/customers" },
            { label: "Academy", href: "/academy" },
            { label: t("about"), href: "/about" },
          ].map((item) => (
            <Link
              key={item.href}
              href={localePath(item.href)}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg hover:bg-[var(--bg-tertiary)] transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <div className="h-px bg-[var(--border-subtle)] my-2" />

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={toggleLocale}
              className="px-3 py-2 text-xs font-mono text-[var(--text-tertiary)] border border-[var(--border-default)] rounded-md"
            >
              {locale === "en" ? "TH" : "EN"}
            </button>
            <Link
              href={localePath("/demo")}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center px-4 py-2 text-sm font-medium text-white bg-[var(--accent-primary)] rounded-lg"
            >
              {t("bookDemo")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
