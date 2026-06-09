"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useLocale } from "next-intl";
import {
  Check,
  Building2,
  Zap,
  Crown,
  Landmark,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { localePath } from "@/lib/locale-path";

/* ------------------------------------------------------------------ */
/*  Tier definitions — NO overlap                                      */
/* ------------------------------------------------------------------ */

interface Tier {
  key: string;
  icon: React.ElementType;
  minRooms: number;
  maxRooms: number;
  base: number;
  perRoom: number;
}

const tiers: Tier[] = [
  { key: "starter",  icon: Building2, minRooms: 1,  maxRooms: 25,  base: 1200, perRoom: 50 },
  { key: "growth",   icon: Zap,       minRooms: 26, maxRooms: 75,  base: 2000, perRoom: 45 },
  { key: "pro",      icon: Crown,     minRooms: 76, maxRooms: 150, base: 3000, perRoom: 40 },
];

/* ------------------------------------------------------------------ */
/*  Copy (EN / TH)                                                     */
/* ------------------------------------------------------------------ */

const i18n = {
  en: {
    title: "PMS + Channel Manager",
    subtitle:
      "One subscription — covers your Property Management System and full Channel Manager. No hidden add-ons.",
    rooms: "rooms",
    roomKey: "room keys",
    mo: "/mo",
    yr: "/yr",
    monthly: "Monthly",
    annually: "Annually",
    save: "Save 17%",
    baseFee: "Base fee",
    total: "Total",
    annualDiscount: "Annual discount (17%)",
    breakdown: "Price breakdown",
    bookDemo: "Book a demo",
    enterprise: {
      name: "Enterprise",
      desc: "150+ rooms or 10+ properties",
      body: "Custom SLA · dedicated onboarding · multi-property dashboard · API access · priority support",
      cta: "Contact sales",
    },
    tiers: {
      starter: {
        name: "Starter",
        tag: "1 – 25 rooms",
        features: [
          "Full PMS + Channel Manager",
          "Unlimited users",
          "OTA connections (Booking, Agoda, Expedia…)",
          "Guest CRM & profiles",
          "Housekeeping module",
          "Email support",
        ],
      },
      growth: {
        name: "Growth",
        tag: "26 – 75 rooms",
        features: [
          "Everything in Starter",
          "Multi-rate plan management",
          "Revenue reports & analytics",
          "TM30 auto-filing",
          "Priority support",
          "Onboarding assistance",
        ],
      },
      pro: {
        name: "Pro",
        tag: "76 – 150 rooms",
        features: [
          "Everything in Growth",
          "Dedicated account manager",
          "Custom integrations",
          "Advanced reporting",
          "Staff training sessions",
          "SLA guarantee",
        ],
      },
    },
  },
  th: {
    title: "PMS + Channel Manager",
    subtitle:
      "สมัครแพ็กเดียวได้ทั้ง PMS และ Channel Manager — ไม่มีค่าใช้จ่ายแอบแฝง",
    rooms: "ห้อง",
    roomKey: "room keys",
    mo: "/เดือน",
    yr: "/ปี",
    monthly: "รายเดือน",
    annually: "รายปี",
    save: "ประหยัด 17%",
    baseFee: "ค่าพื้นฐาน",
    total: "รวม",
    annualDiscount: "ส่วนลดรายปี (17%)",
    breakdown: "รายละเอียดราคา",
    bookDemo: "จองเดโม",
    enterprise: {
      name: "Enterprise",
      desc: "150+ ห้อง หรือ 10+ โรงแรม",
      body: "SLA เฉพาะ · onboarding ส่วนตัว · dashboard หลาย property · API access · priority support",
      cta: "ติดต่อทีมขาย",
    },
    tiers: {
      starter: {
        name: "Starter",
        tag: "1 – 25 ห้อง",
        features: [
          "PMS + Channel Manager เต็มระบบ",
          "ผู้ใช้ไม่จำกัด",
          "เชื่อม OTA (Booking, Agoda, Expedia…)",
          "Guest CRM & โปรไฟล์แขก",
          "ระบบ Housekeeping",
          "ซัพพอร์ตทาง Email",
        ],
      },
      growth: {
        name: "Growth",
        tag: "26 – 75 ห้อง",
        features: [
          "ทุกอย่างใน Starter",
          "จัดการ Rate Plan หลายตัว",
          "รายงานรายได้ & Analytics",
          "TM30 ยื่นอัตโนมัติ",
          "Priority support",
          "ช่วยตั้งค่าเริ่มต้น",
        ],
      },
      pro: {
        name: "Pro",
        tag: "76 – 150 ห้อง",
        features: [
          "ทุกอย่างใน Growth",
          "Account manager เฉพาะ",
          "เชื่อมต่อระบบแบบ custom",
          "รายงานขั้นสูง",
          "อบรมทีมงาน",
          "SLA รับประกัน",
        ],
      },
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function tierFor(rooms: number): Tier {
  if (rooms <= 25) return tiers[0];
  if (rooms <= 75) return tiers[1];
  return tiers[2];
}

function price(tier: Tier, rooms: number) {
  return tier.base + tier.perRoom * rooms;
}

function fmt(n: number) {
  return "฿" + n.toLocaleString("en-US");
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function PmsPricingSlider() {
  const locale = useLocale();
  const t = locale === "th" ? i18n.th : i18n.en;
  const [rooms, setRooms] = useState(30);
  const [annual, setAnnual] = useState(false);
  const sliderRef = useRef<HTMLInputElement>(null);

  const tier = useMemo(() => tierFor(rooms), [rooms]);
  const tierIdx = tiers.indexOf(tier);
  const tc = t.tiers[tier.key as keyof typeof t.tiers];
  const monthlyTotal = price(tier, rooms);
  const discount = annual ? Math.round(monthlyTotal * 0.17) : 0;
  const total = monthlyTotal - discount;
  const pct = ((rooms - 1) / (150 - 1)) * 100;

  const jumpToTier = useCallback((idx: number) => {
    const t = tiers[idx];
    setRooms(Math.round((t.minRooms + t.maxRooms) / 2));
  }, []);

  /* tier boundary markers (percent along 1-150) */
  const markers = [
    { pct: ((25 - 1) / 149) * 100, label: "25" },
    { pct: ((75 - 1) / 149) * 100, label: "75" },
  ];

  return (
    <div className="space-y-10">
      {/* ---- Header ---- */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
          {t.title}
        </h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
          {t.subtitle}
        </p>

        {/* Billing toggle */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <span className={`text-sm font-medium transition-colors ${!annual ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}>
            {t.monthly}
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
              annual ? "bg-[var(--accent-primary)]" : "bg-[var(--border-default)]"
            }`}
            aria-label="Toggle annual billing"
          >
            <div
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
                annual ? "translate-x-[26px]" : "translate-x-0.5"
              }`}
            />
          </button>
          <span className={`text-sm font-medium transition-colors ${annual ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}>
            {t.annually}
          </span>
          {annual && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
              {t.save}
            </span>
          )}
        </div>
      </div>

      {/* ---- Main card ---- */}
      <div className="relative max-w-4xl mx-auto rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xl shadow-slate-200/50 overflow-hidden">
        {/* Top accent line */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />

        <div className="p-6 md:p-10">
          {/* ---- Tier tabs ---- */}
          <div className="flex items-stretch gap-3 mb-10 overflow-x-auto pb-1">
            {tiers.map((tr, i) => {
              const Icon = tr.icon;
              const active = i === tierIdx;
              const copy = t.tiers[tr.key as keyof typeof t.tiers];
              return (
                <button
                  key={tr.key}
                  onClick={() => jumpToTier(i)}
                  className={`group relative flex-1 min-w-[140px] rounded-xl border-2 p-4 text-left transition-all duration-200 ${
                    active
                      ? "border-[var(--accent-primary)] bg-indigo-50/60 shadow-md shadow-indigo-500/10"
                      : "border-[var(--border-subtle)] bg-white hover:border-indigo-200 hover:bg-indigo-50/30"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon
                      size={16}
                      className={active ? "text-[var(--accent-primary)]" : "text-[var(--text-tertiary)]"}
                    />
                    <span
                      className={`text-sm font-semibold ${
                        active ? "text-[var(--accent-primary)]" : "text-[var(--text-primary)]"
                      }`}
                    >
                      {copy.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-tertiary)]">{copy.tag}</p>
                  <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                    {fmt(tr.base)} + {fmt(tr.perRoom)}
                    <span className="text-[var(--text-tertiary)]">/key</span>
                  </p>
                  {active && (
                    <div className="absolute -bottom-[2px] left-4 right-4 h-[2px] rounded-full bg-[var(--accent-primary)]" />
                  )}
                </button>
              );
            })}

            {/* Enterprise tab */}
            <Link
              href={localePath(locale, "/contact")}
              className="group relative flex-1 min-w-[140px] rounded-xl border-2 border-slate-800 bg-[#0B1120] p-4 text-left transition-all duration-200 hover:border-indigo-500/50"
            >
              <div className="flex items-center gap-2 mb-2">
                <Landmark size={16} className="text-indigo-400" />
                <span className="text-sm font-semibold text-white">{t.enterprise.name}</span>
              </div>
              <p className="text-[11px] text-slate-400">{t.enterprise.desc}</p>
              <p className="mt-1 flex items-center gap-1 text-xs text-indigo-400">
                {t.enterprise.cta} <ArrowRight size={11} />
              </p>
            </Link>
          </div>

          {/* ---- Price display + slider ---- */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-8 lg:gap-10">
            {/* Left — price + slider */}
            <div>
              {/* Active tier label */}
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-[var(--accent-primary)] text-xs font-semibold">
                  {tc.name}
                </span>
                <span className="text-xs text-[var(--text-tertiary)]">{tc.tag}</span>
              </div>

              {/* Big price */}
              <div className="mb-6">
                {annual && (
                  <div className="mb-1">
                    <span className="font-mono text-lg text-[var(--text-tertiary)] line-through">
                      {fmt(monthlyTotal)}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono text-5xl md:text-[3.5rem] font-bold text-[var(--text-primary)] tabular-nums leading-none">
                    {fmt(total)}
                  </span>
                  <span className="text-base text-[var(--text-tertiary)]">{t.mo}</span>
                </div>
                {annual && (
                  <p className="mt-1.5 text-xs font-medium text-emerald-600">
                    {t.save} — {fmt(discount)}{t.mo}
                  </p>
                )}
                <p className="mt-2 text-xs text-[var(--text-tertiary)]">
                  {t.baseFee} {fmt(tier.base)} + {rooms} keys × {fmt(tier.perRoom)}
                </p>
              </div>

              {/* Slider */}
              <div className="space-y-2 mb-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-1.5">
                    <span className="font-mono text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                      {rooms}
                    </span>
                    <span className="text-sm text-[var(--text-tertiary)]">{t.rooms}</span>
                  </div>
                </div>

                {/* Custom slider track */}
                <div className="relative pt-2 pb-6">
                  <input
                    ref={sliderRef}
                    type="range"
                    min={1}
                    max={150}
                    value={rooms}
                    onChange={(e) => setRooms(Number(e.target.value))}
                    className="pricing-slider w-full"
                    style={{ "--slider-pct": `${pct}%` } as React.CSSProperties}
                  />
                  {/* Tier boundary markers */}
                  <div className="absolute left-0 right-0 top-[18px] pointer-events-none">
                    {markers.map((m) => (
                      <div
                        key={m.label}
                        className="absolute -translate-x-1/2"
                        style={{ left: `${m.pct}%` }}
                      >
                        <div className="w-px h-3 bg-[var(--border-default)] mx-auto" />
                        <p className="mt-1 text-[9px] font-mono text-[var(--text-tertiary)] text-center">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                  {/* Edge labels */}
                  <div className="absolute left-0 right-0 bottom-0 flex justify-between text-[9px] font-mono text-[var(--text-tertiary)]">
                    <span>1</span>
                    <span>150</span>
                  </div>
                </div>

                {/* Tier color bar */}
                <div className="flex h-1.5 rounded-full overflow-hidden">
                  <div className="bg-indigo-400" style={{ width: `${((25) / 150) * 100}%` }} />
                  <div className="bg-violet-500" style={{ width: `${((75 - 25) / 150) * 100}%` }} />
                  <div className="bg-cyan-500" style={{ width: `${((150 - 75) / 150) * 100}%` }} />
                </div>
                <div className="flex text-[9px] font-mono text-[var(--text-tertiary)]">
                  <span style={{ width: `${((25) / 150) * 100}%` }} className="text-center">Starter</span>
                  <span style={{ width: `${((75 - 25) / 150) * 100}%` }} className="text-center">Growth</span>
                  <span style={{ width: `${((150 - 75) / 150) * 100}%` }} className="text-center">Pro</span>
                </div>
              </div>

              {/* Breakdown */}
              <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-4 mb-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-[var(--text-tertiary)] mb-3">
                  {t.breakdown}
                </p>
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">{t.baseFee}</span>
                    <span className="font-mono font-medium text-[var(--text-primary)]">{fmt(tier.base)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">
                      {rooms} {t.roomKey} × {fmt(tier.perRoom)}
                    </span>
                    <span className="font-mono font-medium text-[var(--text-primary)]">
                      {fmt(tier.perRoom * rooms)}
                    </span>
                  </div>
                  {annual && (
                    <div className="flex justify-between text-emerald-600">
                      <span>{t.annualDiscount}</span>
                      <span className="font-mono font-medium">-{fmt(discount)}</span>
                    </div>
                  )}
                  <div className="h-px bg-[var(--border-subtle)] my-1.5" />
                  <div className="flex justify-between font-semibold">
                    <span className="text-[var(--text-primary)]">{t.total}</span>
                    <span className="font-mono text-[var(--accent-primary)]">
                      {fmt(total)}{t.mo}
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href={localePath(locale, "/demo")}
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-medium bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)] shadow-lg shadow-indigo-500/20 transition-colors"
              >
                {t.bookDemo}
                <ArrowRight size={15} />
              </Link>
            </div>

            {/* Divider */}
            <div className="hidden lg:block bg-[var(--border-subtle)]" />

            {/* Right — features */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-primary)] mb-5">
                {tc.name} includes
              </p>
              <ul className="space-y-4">
                {tc.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mt-0.5">
                      <Check size={11} className="text-emerald-600" strokeWidth={3} />
                    </div>
                    <span className="text-sm text-[var(--text-secondary)] leading-snug">{f}</span>
                  </li>
                ))}
              </ul>

              {/* Per-room cost mini badge */}
              <div className="mt-8 grid grid-cols-3 gap-2">
                {tiers.map((tr) => {
                  const active = tr.key === tier.key;
                  return (
                    <div
                      key={tr.key}
                      className={`rounded-lg p-3 text-center border transition-all ${
                        active
                          ? "border-[var(--accent-primary)]/40 bg-indigo-50/50"
                          : "border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                      }`}
                    >
                      <p className="font-mono text-lg font-bold text-[var(--text-primary)]">
                        {fmt(tr.perRoom)}
                      </p>
                      <p className="text-[10px] text-[var(--text-tertiary)]">per key</p>
                      <p className={`mt-1 text-[10px] font-semibold ${active ? "text-[var(--accent-primary)]" : "text-[var(--text-tertiary)]"}`}>
                        {t.tiers[tr.key as keyof typeof t.tiers].name}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
