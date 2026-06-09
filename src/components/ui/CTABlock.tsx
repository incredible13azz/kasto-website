import Link from "next/link";
import { useLocale } from "next-intl";
import { localePath } from "@/lib/locale-path";

interface Props {
  headline: string;
  cta1: { label: string; href: string };
  cta2?: { label: string; href: string };
}

export default function CTABlock({ headline, cta1, cta2 }: Props) {
  const locale = useLocale();

  return (
    <section className="kasto-dark-section relative overflow-hidden bg-[#0F172A]">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-purple-600/10 pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-6 py-24 md:py-32 text-center">
        <h2 className="kasto-dark-section__headline text-3xl md:text-4xl lg:text-5xl font-semibold max-w-2xl mx-auto mb-8 tracking-tight">
          {headline}
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={localePath(locale, cta1.href)}
            className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors shadow-lg shadow-indigo-500/25"
          >
            {cta1.label}
          </Link>
          {cta2 && (
            <Link
              href={localePath(locale, cta2.href)}
              className="kasto-dark-section__secondary inline-flex items-center px-6 py-3 text-sm font-medium border rounded-lg transition-colors"
            >
              {cta2.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
