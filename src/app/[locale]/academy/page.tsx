"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "next-intl";
import {
  CalendarDays,
  MapPin,
  Clock,
  Coffee,
  Users,
  GraduationCap,
  ArrowRight,
  Sparkles,
  BarChart3,
  Target,
  TrendingUp,
  Layers,
  Megaphone,
  DollarSign,
  FileSpreadsheet,
  CheckCircle2,
} from "lucide-react";
import { localePath } from "@/lib/locale-path";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const day1Modules = [
  {
    title: "OTA Algorithm 101",
    desc: "เบื้องหลัง Ranking ที่ KAM เห็นจริง — Conversion, Cancellation, Review, Price Competitiveness, Content, Availability",
    descEn: "Behind the scenes of Ranking — Conversion, Cancellation, Review, Price Competitiveness, Content, Availability",
    time: "1.5 hrs",
    icon: Target,
  },
  {
    title: "Promotion Stacking",
    desc: "กลไกซ้อนโปร Member, Mobile, Early Bird, Last Minute — คุมส่วนลดสุทธิ + Workshop คำนวณ",
    descEn: "Stack promotions (Member, Mobile, Early Bird, Last Minute) while controlling net discount + Workshop",
    time: "1.5 hrs",
    icon: Layers,
  },
  {
    title: "Optimizer & Smart Tools",
    desc: "Genius / Preferred / Accelerator / Sponsored — คำนวณ Cost per Booking และ ROAS + Workshop",
    descEn: "Genius / Preferred / Accelerator / Sponsored — Calculate Cost per Booking & ROAS + Workshop",
    time: "1.5 hrs",
    icon: Sparkles,
  },
  {
    title: "Reach & Visibility",
    desc: "ขยาย Reach ผ่าน Market Segment / Geo / Mobile + Live Audit หน้า OTA ของผู้เข้าอบรม",
    descEn: "Expand Reach via Market Segment / Geo / Mobile + Live OTA Listing Audit",
    time: "1.5 hrs",
    icon: Megaphone,
  },
];

const day2Modules = [
  {
    title: "Revenue Management 101",
    desc: "ศัพท์พื้นฐาน ADR, Occupancy, RevPAR, GOPPAR — ความต่างของยอดขายกับกำไรสุทธิ",
    descEn: "Core KPIs: ADR, Occupancy, RevPAR, GOPPAR — difference between top-line revenue and net profit",
    time: "1.5 hrs",
    icon: BarChart3,
  },
  {
    title: "Demand, Pickup & Forecasting",
    desc: "อ่าน Demand, Seasonality, Booking Pace & Pickup — Forecast แบบง่ายด้วย Excel + Workshop",
    descEn: "Read Demand, Seasonality, Booking Pace & Pickup — Simple Excel Forecasting + Workshop",
    time: "1.5 hrs",
    icon: TrendingUp,
  },
  {
    title: "Pricing & Inventory Basics",
    desc: "Dynamic Pricing เบื้องต้น, BAR & Rate Fences, Stop Sell, CTA/CTD, MinLOS + Workshop",
    descEn: "Intro to Dynamic Pricing, BAR & Rate Fences, Stop Sell, CTA/CTD, MinLOS + Workshop",
    time: "1.5 hrs",
    icon: DollarSign,
  },
  {
    title: "Channel Mix & Distribution Cost",
    desc: "ต้นทุนจริงแต่ละช่องทาง, Net Revenue ต่อ Channel, ลด OTA Dependency + 60-Day Action Plan",
    descEn: "True cost per channel, Net Revenue per Channel, reduce OTA dependency + 60-Day Action Plan",
    time: "1.5 hrs",
    icon: FileSpreadsheet,
  },
];

const tools = [
  "OTA Ranking Scorecard",
  "Promotion Stack Calculator",
  "Sponsored/ROAS Worksheet",
  "RevPAR & KPI Dashboard",
  "Pickup & Forecast Template",
  "Channel Mix Calculator",
  "60-Day Action Plan",
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function AcademyPage() {
  const locale = useLocale();
  const th = locale === "th";

  return (
    <>
      {/* ==================== HERO ==================== */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-[#0B1120]" />
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none [background-image:linear-gradient(rgba(148,163,184,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.4)_1px,transparent_1px)] [background-size:48px_48px]" />
        <div className="absolute top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-[radial-gradient(circle,rgba(79,70,229,0.12),transparent_60%)] pointer-events-none" />

        <div className="relative max-w-[1280px] mx-auto px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-xs font-mono uppercase tracking-wider text-indigo-300">
                Okasto Academy
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-xs font-medium text-emerald-400">
                {th ? "หลักสูตร 2 วัน · เลือกเรียนแยกได้" : "2-Day Course · Pick either day"}
              </span>
            </div>

            <p className="font-mono text-sm text-cyan-400 mb-4">
              THE OTA & REVENUE INTENSIVE · 2026
            </p>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
              <span className="text-white">Control the OTA.</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300">
                Master Revenue.
              </span>
            </h1>

            <p className="text-lg text-white/80 max-w-2xl mb-8 leading-relaxed">
              {th
                ? "เจาะลึก Algorithm, Promotion Stacking & Revenue Management โดย คนที่เคยอยู่ฝั่ง OTA จะสอนคุณเอาชนะ OTA"
                : "Deep-dive into OTA Algorithm, Promotion Stacking & Revenue Management — taught by ex-OTA insiders who now fight for your hotel"}
            </p>

            {/* Key details */}
            <div className="flex flex-wrap gap-4 mb-8 text-sm text-white/70">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} className="text-indigo-400" />
                <span>18–19 {th ? "กรกฎาคม" : "July"} 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-indigo-400" />
                <span>The Standard, Mahanakhon</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-indigo-400" />
                <span>6 {th ? "ชม./วัน" : "hrs/day"}</span>
              </div>
              <div className="flex items-center gap-2">
                <Coffee size={16} className="text-indigo-400" />
                <span>{th ? "รวม Coffee Break + Lunch" : "Coffee Break + Lunch included"}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/contact")}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/25 transition-all"
              >
                {th ? "สำรองที่นั่ง" : "Reserve your seat"}
                <ArrowRight size={16} />
              </Link>
              <span className="inline-flex items-center px-4 py-3 text-xs font-mono text-slate-400 border border-slate-700 rounded-xl">
                {th ? "ที่นั่งจำกัด" : "Limited seats"}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2-DAY CARDS ==================== */}
      <section className="section bg-[var(--bg-secondary)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Day 1 */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 md:p-8 shadow-lg shadow-slate-200/30 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500" />
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
                  Day 1 · 18 Jul
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">OTA Mastery</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                {th
                  ? "เจาะ Algorithm & Ranking, ซ้อนโปรให้เห็นมากขึ้นโดยคุมส่วนลด, ใช้ Optimizer และเพิ่ม Reach"
                  : "Master Algorithm & Ranking, stack promotions for visibility while controlling discounts, use Optimizer tools, and expand Reach"}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {["Algorithm", "Promotion Stacking", "Optimizer", "Reach"].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg bg-[var(--bg-tertiary)] text-[11px] font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-3xl font-bold text-[var(--text-primary)]">฿5,900</span>
                <span className="text-sm text-[var(--text-tertiary)]">/ {th ? "วัน" : "day"}</span>
              </div>
            </div>

            {/* Day 2 */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 md:p-8 shadow-lg shadow-slate-200/30 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500" />
              <div className="flex items-center gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-[11px] font-bold text-emerald-600 uppercase tracking-wider">
                  Day 2 · 19 Jul
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2">Revenue & Distribution</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
                {th
                  ? "ปูพื้นฐาน Revenue Management ตั้งแต่ KPI, Pickup, การตั้งราคา ถึง Channel Mix — เริ่มจากศูนย์ได้"
                  : "Build Revenue Management foundations from KPI, Pickup, Pricing to Channel Mix — start from zero"}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {["RevPAR & KPI", "Pickup", "Pricing", "Channel Mix"].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg bg-[var(--bg-tertiary)] text-[11px] font-medium text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-3xl font-bold text-[var(--text-primary)]">฿5,900</span>
                <span className="text-sm text-[var(--text-tertiary)]">/ {th ? "วัน" : "day"}</span>
              </div>
            </div>
          </div>

          {/* Bundle deal */}
          <div className="max-w-5xl mx-auto mt-6">
            <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-cyan-600 p-[2px]">
              <div className="rounded-[14px] bg-white px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Sparkles size={20} className="text-indigo-500" />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {th ? "จอง 2 วัน ลด 10%" : "Book both days — save 10%"}
                    </p>
                    <p className="text-xs text-[var(--text-tertiary)]">
                      {th
                        ? "ครบทั้งระบบ ตั้งแต่ดึงคนเข้า OTA จนถึงกำไรสุทธิ"
                        : "Complete system — from OTA traffic to net profit"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-sm text-[var(--text-tertiary)] line-through">฿11,800</span>
                    <span className="ml-2 font-mono text-2xl font-bold text-[var(--accent-primary)]">฿10,620</span>
                  </div>
                  <Link
                    href={localePath(locale, "/contact")}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium bg-[var(--accent-primary)] text-white hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    {th ? "สำรองที่นั่ง" : "Reserve"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== DETAILED AGENDA ==================== */}
      <section className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-3">
              {th ? "เนื้อหาหลักสูตร" : "COURSE AGENDA"}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
              {th ? "เรียนรู้อะไรบ้าง" : "What you'll learn"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Day 1 modules */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 text-xs font-bold">D1</div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">OTA Mastery</h3>
              </div>
              <div className="space-y-4">
                {day1Modules.map((m, i) => {
                  const Icon = m.icon;
                  return (
                    <div key={i} className="flex gap-4 p-4 rounded-xl border border-[var(--border-subtle)] bg-white hover:shadow-md transition-shadow">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-semibold text-[var(--text-primary)]">{m.title}</p>
                          <span className="text-[10px] font-mono text-[var(--text-tertiary)]">{m.time}</span>
                        </div>
                        <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                          {th ? m.desc : m.descEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Day 2 modules */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 text-xs font-bold">D2</div>
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">Revenue & Distribution</h3>
              </div>
              <div className="space-y-4">
                {day2Modules.map((m, i) => {
                  const Icon = m.icon;
                  return (
                    <div key={i} className="flex gap-4 p-4 rounded-xl border border-[var(--border-subtle)] bg-white hover:shadow-md transition-shadow">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-semibold text-[var(--text-primary)]">{m.title}</p>
                          <span className="text-[10px] font-mono text-[var(--text-tertiary)]">{m.time}</span>
                        </div>
                        <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                          {th ? m.desc : m.descEn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== INSTRUCTORS ==================== */}
      <section className="section bg-[#0B1120]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-12">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-indigo-400 mb-3">
              {th ? "วิทยากร" : "INSTRUCTORS"}
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">
              {th ? "เรียนจากคนที่เคยอยู่ฝั่ง OTA" : "Learn from ex-OTA insiders"}
            </h2>
            <p className="mt-3 text-white/60 max-w-lg mx-auto text-sm">
              {th
                ? "ทั้งสองท่านเคยอยู่ฝั่ง OTA จึงเข้าใจเกมจากข้างใน และตอนนี้อยู่ฝั่งโรงแรม จึงรู้ว่าจะสร้างกำไรให้โรงแรมอย่างไร"
                : "Both instructors worked inside OTAs — they understand the game from within, and now fight on the hotel side"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Phusit */}
            <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-indigo-500/40 overflow-hidden flex-shrink-0">
                  <Image
                    src="/images/academy/phusit.jpg"
                    alt="Phusit Makmangme"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-base font-semibold text-white">Phusit Makmangme</p>
                  <p className="text-sm text-cyan-400">Founder, Okasto</p>
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                {th
                  ? "อดีต Key Account Manager — Agoda & Expedia เชี่ยวชาญ OTA Algorithm, Promotion และการเพิ่ม Reach ของโรงแรมอิสระ"
                  : "Ex-KAM at Agoda & Expedia. Expert in OTA Algorithm, Promotions, and Reach optimization for independent hotels"}
              </p>
            </div>

            {/* Weeraphat */}
            <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-indigo-500/40 overflow-hidden flex-shrink-0">
                  <Image
                    src="/images/academy/weeraphat.png"
                    alt="Weeraphat Choktiamornchai"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-base font-semibold text-white">Weeraphat Choktiamornchai</p>
                  <p className="text-sm text-cyan-400">Director of Revenue, The Standard</p>
                </div>
              </div>
              <p className="text-sm text-white/70 leading-relaxed">
                {th
                  ? "อดีต Key Account Manager — Agoda & Booking.com เชี่ยวชาญ Revenue Management และ Distribution ระดับ Lifestyle/Luxury"
                  : "Ex-KAM at Agoda & Booking.com. Expert in Revenue Management and Distribution for Lifestyle/Luxury properties"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TOOLS ==================== */}
      <section className="section">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center mb-10">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-3">
              {th ? "เครื่องมือที่ได้รับ" : "TOOLS YOU'LL GET"}
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-primary)] tracking-tight">
              {th ? "7 เครื่องมือใช้งานได้จริงหลังจบคอร์ส" : "7 practical tools to use after the course"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {tools.map((tool, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-xl border border-[var(--border-subtle)] bg-white"
              >
                <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" />
                <span className="text-sm text-[var(--text-secondary)]">{tool}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHO SHOULD ATTEND ==================== */}
      <section className="section bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)]">
        <div className="max-w-[1280px] mx-auto px-6">
          <h2 className="text-2xl font-semibold text-[var(--text-primary)] text-center mb-10">
            {th ? "ใครควรเรียนวันไหน" : "Which day is right for you?"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="p-6 rounded-xl border border-[var(--border-subtle)] bg-white">
              <span className="px-2 py-0.5 rounded bg-indigo-50 text-[10px] font-bold text-indigo-600 uppercase">Day 1</span>
              <h3 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                {th ? "ดูแล OTA โดยตรง" : "OTA managers"}
              </h3>
              <p className="mt-2 text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {th
                  ? "อยากเพิ่ม Ranking/Reach และคุมโปรให้ไม่ขาดทุน"
                  : "Want to boost Ranking/Reach and control promotions without losing margin"}
              </p>
            </div>
            <div className="p-6 rounded-xl border border-[var(--border-subtle)] bg-white">
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-[10px] font-bold text-emerald-600 uppercase">Day 2</span>
              <h3 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                {th ? "เริ่มต้น Revenue Management" : "Revenue beginners"}
              </h3>
              <p className="mt-2 text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {th
                  ? "อยากปูพื้นฐาน ตั้งราคา จัดการ Inventory และ Channel"
                  : "Want to build foundations in pricing, inventory, and channel management"}
              </p>
            </div>
            <div className="p-6 rounded-xl border-2 border-[var(--accent-primary)]/30 bg-indigo-50/30">
              <span className="px-2 py-0.5 rounded bg-[var(--accent-primary)] text-[10px] font-bold text-white uppercase">{th ? "ทั้ง 2 วัน" : "Both days"}</span>
              <h3 className="mt-3 text-sm font-semibold text-[var(--text-primary)]">
                {th ? "GM / Owner" : "GM / Owners"}
              </h3>
              <p className="mt-2 text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {th
                  ? "ต้องการภาพรวมครบ ตั้งแต่ดึงคนเข้าผ่าน OTA จนถึงทำกำไรสุทธิทั้งระบบ"
                  : "Need the full picture — from driving OTA traffic to maximising net profit"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== LOGISTICS + CTA ==================== */}
      <section className="section bg-[#0B1120]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-8">
            {th ? "พร้อมเอาชนะ OTA?" : "Ready to control the OTA?"}
          </h2>

          <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm text-slate-200">
            <div className="flex items-center gap-2">
              <CalendarDays size={16} className="text-cyan-400" />
              18–19 {th ? "กรกฎาคม" : "July"} 2026
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-cyan-400" />
              The Standard, Mahanakhon
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-cyan-400" />
              {th ? "ที่นั่งจำกัด" : "Limited seats"}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/25 transition-all"
            >
              {th ? "สำรองที่นั่ง" : "Reserve your seat"}
              <ArrowRight size={16} />
            </Link>
            <div className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-slate-700 text-slate-300">
              <span className="text-sm line-through text-slate-500">฿11,800</span>
              <span className="font-mono text-xl font-bold text-white">฿10,620</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-[10px] font-semibold text-emerald-400">-10%</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
