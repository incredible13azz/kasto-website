import Link from "next/link";
import { useLocale } from "next-intl";
import { ArrowRight, Check } from "lucide-react";
import type { CommercialPackage } from "@/lib/package-data";
import { localePath } from "@/lib/locale-path";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  packages: CommercialPackage[];
  sourceNote?: string;
};

export default function PackageGrid({
  eyebrow,
  title,
  description,
  packages,
  sourceNote,
}: Props) {
  const locale = useLocale();
  const ctaLabel = locale === "th" ? "คุยกับทีม Kasto" : "Talk to Kasto";
  const startsFromLabel = locale === "th" ? "เริ่มต้น" : "Starts from";
  const todayLabel = locale === "th" ? "รายละเอียดราคา" : "Pricing detail";
  const includedLabel = locale === "th" ? "สิ่งที่รวมในแพ็กเกจ" : "Included";

  // Balance the grid to the number of packages so rows fill evenly
  // (4 → 2×2, 2 → side by side, 1 → single, 3 → three across).
  const count = packages.length;
  const gridClass =
    count === 1
      ? "grid grid-cols-1 max-w-sm"
      : count === 2
        ? "grid grid-cols-1 sm:grid-cols-2 max-w-3xl"
        : count === 4
          ? "grid grid-cols-1 sm:grid-cols-2"
          : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3";

  return (
    <div className="space-y-7">
      <div className="max-w-3xl">
        {eyebrow && (
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-primary)]">
            {eyebrow}
          </p>
        )}
        <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm md:text-base leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>

      <div className={`${gridClass} gap-4`}>
        {packages.map((pkg) => (
          <article
            key={pkg.name}
            className="group relative flex min-h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-primary)]/40 hover:shadow-2xl hover:shadow-indigo-500/10"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--accent-primary)] via-indigo-400 to-cyan-300 opacity-80" />

            <div className="mb-6">
              {pkg.badge && (
                <span className="inline-block rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  {pkg.badge}
                </span>
              )}
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                {pkg.name}
              </h3>
            </div>

            {pkg.audience && (
              <p className="mb-5 min-h-[3rem] text-sm leading-relaxed text-[var(--text-secondary)]">
                {pkg.audience}
              </p>
            )}

            <div className="mb-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-tertiary)]">
                {startsFromLabel}
              </p>
              <p className="mt-1 font-mono text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                {pkg.price}
              </p>
              {pkg.meta && (
                <p className="mt-3 rounded-xl border border-[var(--border-subtle)] bg-white px-3 py-2 text-xs text-[var(--text-secondary)]">
                  <span className="font-mono uppercase tracking-wider text-[var(--text-tertiary)]">
                    {todayLabel}:{" "}
                  </span>
                  {pkg.meta}
                </p>
              )}
            </div>

            <Link
              href={localePath(locale, "/contact")}
              className="mb-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-colors hover:bg-[var(--accent-hover)]"
            >
              {ctaLabel}
              <ArrowRight size={15} />
            </Link>

            <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--text-tertiary)]">
              {includedLabel}
            </p>
            <ul className="space-y-2.5">
              {pkg.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-snug text-[var(--text-secondary)]"
                >
                  <Check
                    size={14}
                    className="mt-0.5 flex-shrink-0 text-[var(--success)]"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {sourceNote && (
        <p className="font-mono text-xs text-[var(--text-tertiary)]">{sourceNote}</p>
      )}
    </div>
  );
}
