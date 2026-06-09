"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export default function ContactPage() {
  const t = useTranslations("contact");
  const form = t.raw("form") as {
    name: string; email: string; hotel: string; rooms: string; phone: string;
    interest: string; message: string; submit: string; interests: string[];
  };
  const info = t.raw("info") as { address: string; email: string; line: string; response: string };

  const [interests, setInterests] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  function toggleInterest(i: string) {
    setInterests((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <section className="relative pt-32 pb-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-semibold text-[var(--text-primary)] tracking-tight mb-4">{t("hero.h1")}</h1>
          <p className="text-lg text-[var(--text-secondary)]">{t("hero.subhead")}</p>
        </div>
      </section>

      <section className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              {submitted ? (
                <div className="p-8 bg-[var(--bg-secondary)] border border-[var(--success)]/30 rounded-xl text-center">
                  <p className="font-mono text-[var(--success)] text-lg mb-2">Message sent.</p>
                  <p className="text-sm text-[var(--text-secondary)]">We&apos;ll reply within 1 business day.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[var(--text-tertiary)] mb-1.5">{form.name}</label>
                      <input required type="text" className="w-full px-4 py-2.5 text-sm bg-white border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[var(--text-tertiary)] mb-1.5">{form.email}</label>
                      <input required type="email" className="w-full px-4 py-2.5 text-sm bg-white border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[var(--text-tertiary)] mb-1.5">{form.hotel}</label>
                      <input type="text" className="w-full px-4 py-2.5 text-sm bg-white border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[var(--text-tertiary)] mb-1.5">{form.rooms}</label>
                      <input type="number" className="w-full px-4 py-2.5 text-sm bg-white border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[var(--text-tertiary)] mb-1.5">{form.phone}</label>
                    <input type="tel" className="w-full px-4 py-2.5 text-sm bg-white border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors" />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[var(--text-tertiary)] mb-2">{form.interest}</label>
                    <div className="flex flex-wrap gap-2">
                      {form.interests.map((interest) => (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => toggleInterest(interest)}
                          className={`px-3 py-1.5 text-xs rounded-lg border transition-colors ${interests.includes(interest) ? "bg-[var(--accent-primary)] border-[var(--accent-primary)] text-white" : "bg-[var(--bg-secondary)] border-[var(--border-default)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/40"}`}
                        >
                          {interest}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[var(--text-tertiary)] mb-1.5">{form.message}</label>
                    <textarea rows={4} className="w-full px-4 py-2.5 text-sm bg-white border border-[var(--border-subtle)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors resize-none" />
                  </div>

                  <button type="submit" className="w-full py-3 text-sm font-medium text-white bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors">
                    {form.submit}
                  </button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div className="p-6 bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm space-y-4">
                {[
                  { label: "Address", value: info.address, icon: MapPin },
                  { label: "Phone", value: (info as Record<string, string>).phone || "+66 97 952 6154", icon: Phone },
                  { label: "Email", value: info.email, icon: Mail },
                  { label: "Line", value: info.line, icon: MessageCircle },
                  { label: "Response time", value: info.response, icon: Clock3 },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--accent-primary)]">
                      <item.icon size={15} />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-[var(--text-tertiary)] mb-0.5">{item.label}</p>
                      <p className="text-sm text-[var(--text-primary)]">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative h-72 overflow-hidden bg-white border border-[var(--border-subtle)] rounded-xl shadow-sm">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--accent-primary)]/30" />
                <div className="absolute inset-y-0 left-1/2 w-px bg-[var(--accent-primary)]/30" />
                <div className="absolute left-[52%] top-[45%] -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <span className="absolute inset-0 rounded-full bg-[var(--accent-primary)]/30 animate-ping" />
                    <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-primary)] text-white shadow-lg shadow-indigo-500/10">
                      <MapPin size={18} />
                    </span>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)]/90 p-4 backdrop-blur">
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    บริษัท โอกาสโต จำกัด (สำนักงานใหญ่)
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">15/4 หมู่ที่ 5 ต.บางรักใหญ่ อ.บางบัวทอง จ.นนทบุรี 11110</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Avg. reply", value: "< 1 day", icon: Clock3 },
                  { label: "Call back", value: "TH / EN", icon: Phone },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-4">
                      <Icon size={16} className="mb-3 text-[var(--accent-primary)]" />
                      <p className="font-mono text-lg font-semibold text-[var(--text-primary)]">{item.value}</p>
                      <p className="text-xs text-[var(--text-tertiary)]">{item.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
