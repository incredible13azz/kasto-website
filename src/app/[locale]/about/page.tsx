import { useLocale, useTranslations } from "next-intl";
import type { Metadata } from "next";
import { metadataFromHero } from "@/lib/page-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return metadataFromHero(locale, "about");
}

export default function AboutPage() {
  const locale = useLocale();
  const t = useTranslations("about");
  const story = t.raw("story") as { h2: string; body: string };
  const valuesHeading = t("valuesHeading");
  const values = t.raw("values") as Array<{ title: string; desc: string }>;
  const team = t.raw("team") as Array<{ name: string; role: string; bio: string }>;
  const legal = t.raw("legal") as { h2: string; name: string; registration: string; address: string };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-[var(--accent-glow)] rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">{t("hero.h1")}</h1>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed">{t("hero.subhead")}</p>
        </div>
      </section>

      {/* Story */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-6 tracking-tight">{story.h2}</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed text-lg">{story.body}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">{valuesHeading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <div key={i} className="p-6 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
                <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{v.title}</h3>
                <p className="text-sm text-[var(--text-secondary)]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-12 tracking-tight">
            {locale === "th" ? "ทีมของเรา" : "The team"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {team.map((member, i) => (
              <div key={i} className="p-6 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
                <div className="w-12 h-12 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-default)] flex items-center justify-center font-mono text-lg text-[var(--text-tertiary)] mb-4">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">{member.name}</h3>
                <p className="text-xs font-mono text-[var(--accent-primary)] mb-2">{member.role}</p>
                <p className="text-sm text-[var(--text-secondary)]">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal */}
      <section className="section border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">{legal.h2}</h2>
          <div className="p-6 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm max-w-md">
            <dl className="space-y-3">
              <div>
                <dt className="text-xs font-mono text-[var(--text-tertiary)]">{locale === "th" ? "บริษัท" : "Company"}</dt>
                <dd className="text-sm text-[var(--text-primary)]">{legal.name}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[var(--text-tertiary)]">{locale === "th" ? "การจดทะเบียน" : "Registration"}</dt>
                <dd className="text-sm text-[var(--text-secondary)]">{legal.registration}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-[var(--text-tertiary)]">{locale === "th" ? "ที่อยู่" : "Address"}</dt>
                <dd className="text-sm text-[var(--text-secondary)]">{legal.address}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
