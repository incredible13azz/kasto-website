import Link from "next/link";
import { Check } from "lucide-react";
import { useLocale } from "next-intl";
import { localePath } from "@/lib/locale-path";

interface Props {
  name: string;
  rooms: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  ctaHref?: string;
  highlight?: boolean;
  badge?: string | null;
}

export default function PricingCard({
  name, rooms, price, period, features, cta, ctaHref = "/demo", highlight, badge,
}: Props) {
  const locale = useLocale();

  return (
    <div
      className={`relative flex flex-col p-6 md:p-8 rounded-xl border transition-all ${
        highlight
          ? "bg-white border-[var(--accent-primary)]/50 shadow-xl shadow-indigo-500/10"
          : "bg-white border-[var(--border-subtle)]"
      }`}
    >
      {badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-[var(--accent-primary)] text-white">
            {badge}
          </span>
        </div>
      )}

      <div className="mb-6">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-tertiary)] mb-1">
          {name}
        </p>
        <p className="text-sm text-[var(--text-secondary)] mb-4">{rooms}</p>
        <div className="flex items-baseline gap-1">
          <span className="font-mono text-4xl font-semibold text-[var(--text-primary)]">{price}</span>
          {period && <span className="text-sm text-[var(--text-tertiary)]">{period}</span>}
        </div>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
            <Check size={14} className="text-[var(--success)] flex-shrink-0 mt-0.5" />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href={localePath(locale, ctaHref)}
        className={`text-center py-2.5 rounded-lg text-sm font-medium transition-colors ${
          highlight
            ? "bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)] shadow-lg shadow-indigo-500/25"
            : "border border-[var(--border-default)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}
