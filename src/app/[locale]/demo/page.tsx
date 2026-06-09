import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { CalendarDays, Check, Clock3, Monitor, Users } from "lucide-react";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { metadataFromHero } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "demo");
}

export default function DemoPage() {
  const t = useTranslations("demo");
  const expectHeading = t("expectHeading");
  const expect = t.raw("expect") as string[];
  const testimonials = t.raw("testimonials") as Array<{ quote: string; name: string; property: string }>;

  return (
    <>
      <section className="relative pt-32 pb-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">{t("hero.h1")}</h1>
          <p className="text-lg text-[var(--text-secondary)]">{t("hero.subhead")}</p>
        </div>
      </section>

      <section className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* What to expect */}
            <div>
              <h2 className="text-xl font-semibold text-[var(--text-primary)] mb-6">{expectHeading}</h2>
              <ul className="space-y-3 mb-10">
                {expect.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[var(--text-secondary)]">
                    <Check size={14} className="text-[var(--success)] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="space-y-4">
                {testimonials.map((t, i) => (
                  <TestimonialCard key={i} quote={t.quote} name={t.name} property={t.property} />
                ))}
              </div>
            </div>

            {/* Calendar embed placeholder */}
            <div className="sticky top-24">
              <div className="overflow-hidden bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm shadow-2xl shadow-indigo-500/10">
                <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">Book a time</h3>
                    <p className="text-xs text-[var(--text-tertiary)]">30-minute product and revenue walkthrough</p>
                  </div>
                  <span className="text-xs font-mono text-[var(--success)] bg-[var(--success)]/10 border border-[var(--success)]/20 rounded-full px-2.5 py-1">
                    Live slots
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-px bg-[var(--border-subtle)]">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, index) => (
                    <div key={day} className="bg-[var(--bg-primary)] px-2 py-2 text-center">
                      <p className="text-[10px] font-mono text-[var(--text-tertiary)]">{day}</p>
                      <p className={`mt-1 text-sm font-semibold ${index === 2 ? "text-[var(--accent-primary)]" : "text-[var(--text-secondary)]"}`}>
                        {18 + index}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-5 space-y-3">
                  {[
                    { time: "10:00", label: "PMS + front desk flow", active: false },
                    { time: "13:30", label: "Revenue strategy review", active: true },
                    { time: "16:00", label: "Full suite walkthrough", active: false },
                  ].map((slot) => (
                    <a
                      key={slot.time}
                      href={`mailto:phusit@okasto.com?subject=Demo request ${slot.time}`}
                      className={`flex items-center justify-between rounded-lg border px-4 py-3 transition-colors ${
                        slot.active
                          ? "border-[var(--accent-primary)]/50 bg-[var(--accent-glow)] text-[var(--text-primary)]"
                          : "border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/40"
                      }`}
                    >
                      <span className="font-mono text-sm">{slot.time}</span>
                      <span className="text-sm">{slot.label}</span>
                    </a>
                  ))}
                </div>

                <div className="grid grid-cols-3 border-t border-[var(--border-subtle)]">
                  {[
                    { icon: Clock3, label: "30 min" },
                    { icon: Monitor, label: "Screen share" },
                    { icon: Users, label: "Revenue team" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="px-3 py-4 text-center border-r border-[var(--border-subtle)] last:border-r-0">
                        <Icon size={16} className="mx-auto mb-2 text-[var(--accent-primary)]" />
                        <p className="text-[11px] text-[var(--text-tertiary)]">{item.label}</p>
                      </div>
                    );
                  })}
                </div>

                <div className="px-5 py-4 bg-[var(--bg-primary)] border-t border-[var(--border-subtle)]">
                  <a
                    href="mailto:phusit@okasto.com?subject=Demo request"
                    className="inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors"
                  >
                    <CalendarDays size={16} />
                    Email us to book
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
