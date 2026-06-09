import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "next-intl";
import { localePath } from "@/lib/locale-path";
import ComingSoonPill from "./ComingSoonPill";

interface Props {
  name: string;
  tagline: string;
  bullets: string[];
  href: string;
  icon?: React.ReactNode;
  soon?: boolean;
  learnMore?: string;
}

export default function ProductCard({ name, tagline, bullets, href, icon, soon, learnMore = "Learn more" }: Props) {
  const locale = useLocale();

  return (
    <div
      className={`group relative flex min-h-[21rem] flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/35 hover:shadow-2xl hover:shadow-indigo-950/10 md:p-8 ${soon ? "opacity-70" : ""}`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)]/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute -right-14 -top-14 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white text-[var(--accent-primary)] shadow-sm transition-transform duration-300 group-hover:scale-105">
          {icon || <span className="w-4 h-4 rounded-sm bg-[var(--accent-primary)]/20" />}
        </div>
        {soon && <ComingSoonPill />}
      </div>

      {/* Content */}
      <h3 className="text-base font-semibold text-[var(--text-primary)] mb-1.5">{name}</h3>
      <p className="text-sm text-[var(--text-secondary)] leading-snug mb-4">{tagline}</p>

      <ul className="space-y-1.5 mb-6 flex-1">
        {bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-[var(--text-tertiary)]">
            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--accent-primary)]/70" />
            {b}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href={localePath(locale, href)}
        className="inline-flex w-fit items-center gap-1.5 rounded-full border border-transparent px-0 py-1 text-sm font-medium text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-primary)]"
      >
        {learnMore}
        <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}
