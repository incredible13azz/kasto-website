import Link from "next/link";
import { useLocale } from "next-intl";
import { localePath } from "@/lib/locale-path";

interface Props {
  eyebrow?: string;
  h1: string;
  subhead: string;
  cta1?: { label: string; href: string; primary?: boolean };
  cta2?: { label: string; href: string };
  visual?: React.ReactNode;
  centered?: boolean;
}

export default function Hero({ eyebrow, h1, subhead, cta1, cta2, visual, centered }: Props) {
  const locale = useLocale();

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      {/* Radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />

      <div className={`relative max-w-[1280px] mx-auto px-6 ${centered ? "text-center" : ""}`}>
        <div className={`${centered ? "max-w-3xl mx-auto" : "max-w-3xl"}`}>
          {eyebrow && (
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-4">
              {eyebrow}
            </p>
          )}

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold text-[var(--text-primary)] tracking-tight mb-6">
            {h1}
          </h1>

          <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed max-w-2xl mb-8">
            {subhead}
          </p>

          {(cta1 || cta2) && (
            <div className={`flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}>
              {cta1 && (
                <Link
                  href={localePath(locale, cta1.href)}
                  className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors"
                >
                  {cta1.label}
                </Link>
              )}
              {cta2 && (
                <Link
                  href={localePath(locale, cta2.href)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[var(--text-secondary)] border border-[var(--border-default)] hover:border-[var(--border-default)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] rounded-lg transition-colors"
                >
                  {cta2.label}
                  <span>→</span>
                </Link>
              )}
            </div>
          )}
        </div>

        {visual && (
          <div className="mt-16 md:mt-20">{visual}</div>
        )}
      </div>
    </section>
  );
}
