"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";

type DashboardVariant = "pms" | "rms" | "rate-insight" | "marketing";

const screenshotMap: Record<
  DashboardVariant,
  { src: string; title: string; label: string; metric: string; note: string }
> = {
  pms: {
    src: "/images/screenshots/pms-dashboard.png",
    title: "Kasto PMS — Dashboard",
    label: "PMS",
    metric: "Front desk",
    note: "Reservations, rooms, and guest profiles in one live view",
  },
  rms: {
    src: "/images/screenshots/rms-recommendation.png",
    title: "Kasto RMS — Recommendations",
    label: "RMS",
    metric: "Revenue pulse",
    note: "Pricing recommendations refresh as pickup and demand shift",
  },
  "rate-insight": {
    src: "/images/screenshots/rate-insight.png",
    title: "Kasto Rate Insight — Comp Set",
    label: "Rate Insight",
    metric: "Market watch",
    note: "Competitor rates and changes surfaced before they hurt ADR",
  },
  marketing: {
    src: "/images/screenshots/pms-calendar.png",
    title: "Kasto PMS — Calendar & Reservations",
    label: "Calendar",
    metric: "Daily ops",
    note: "Room movement, stay patterns, and availability stay visible",
  },
};

const screenshotMapTh: Record<
  DashboardVariant,
  { src: string; title: string; label: string; metric: string; note: string }
> = {
  pms: {
    src: "/images/screenshots/pms-dashboard.png",
    title: "Kasto PMS — แดชบอร์ด",
    label: "PMS",
    metric: "งานหน้าเคาน์เตอร์",
    note: "การจอง ห้องพัก และโปรไฟล์แขกอยู่ในมุมมองเดียวที่อัปเดตตลอด",
  },
  rms: {
    src: "/images/screenshots/rms-recommendation.png",
    title: "Kasto RMS — คำแนะนำราคา",
    label: "RMS",
    metric: "สัญญาณรายได้",
    note: "คำแนะนำราคาปรับตาม pickup และ demand ที่เปลี่ยนระหว่างวัน",
  },
  "rate-insight": {
    src: "/images/screenshots/rate-insight.png",
    title: "Kasto Rate Insight — ราคาคู่แข่ง",
    label: "Rate Insight",
    metric: "จับตาตลาด",
    note: "เห็นราคาคู่แข่งและความเปลี่ยนแปลงก่อนกระทบ ADR",
  },
  marketing: {
    src: "/images/screenshots/pms-calendar.png",
    title: "Kasto PMS — ปฏิทินและการจอง",
    label: "ปฏิทิน",
    metric: "งานประจำวัน",
    note: "การย้ายห้อง รูปแบบการเข้าพัก และห้องว่างยังเห็นได้ชัด",
  },
};

interface Props {
  variant?: DashboardVariant;
  autoCycle?: boolean;
  showSwitcher?: boolean;
  className?: string;
  featured?: boolean;
}

const heroCycle: DashboardVariant[] = ["pms", "rms", "rate-insight", "marketing"];

export default function DashboardMockup({
  variant = "pms",
  autoCycle = false,
  showSwitcher = false,
  className = "",
  featured = false,
}: Props) {
  const locale = useLocale();
  const activeMap = locale === "th" ? screenshotMapTh : screenshotMap;
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 2, y: -1 });
  const [activeVariant, setActiveVariant] = useState<DashboardVariant>(variant);
  const [isFading, setIsFading] = useState(false);
  const screenshot = activeMap[activeVariant] ?? activeMap.pms;
  const featuredCopy =
    locale === "th"
      ? { signal: "สัญญาณรายได้", lift: "RevPAR เพิ่ม", connected: "เชื่อมต่อแล้ว", hotels: "โรงแรมที่ดูแล", synced: "ข้อมูลเชื่อมกัน", live: "สด" }
      : { signal: "Live signal", lift: "RevPAR lift", connected: "Connected", hotels: "hotels managed", synced: "Synced stack", live: "Live" };

  useEffect(() => {
    setActiveVariant(variant);
  }, [variant]);

  useEffect(() => {
    if (!autoCycle) return;

    const interval = window.setInterval(() => {
      setIsFading(true);
      window.setTimeout(() => {
        setActiveVariant((current) => {
          const index = heroCycle.indexOf(current);
          return heroCycle[(index + 1) % heroCycle.length];
        });
        setIsFading(false);
      }, 140);
    }, 4200);

    return () => window.clearInterval(interval);
  }, [autoCycle]);

  function selectVariant(nextVariant: DashboardVariant) {
    if (nextVariant === activeVariant) return;
    setIsFading(true);
    window.setTimeout(() => {
      setActiveVariant(nextVariant);
      setIsFading(false);
    }, 120);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ x: y * -5 + 2, y: x * 6 - 1 });
  }

  function handlePointerLeave() {
    setTilt({ x: 2, y: -1 });
  }

  return (
    <div
      ref={ref}
      className={`dashboard-mockup hero-product-stage relative mx-auto ${className || "max-w-2xl"}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="hero-product-stage__mesh" />
      <div className="hero-product-stage__halo hero-product-stage__halo--one" />
      <div className="hero-product-stage__halo hero-product-stage__halo--two" />

      {featured && (
        <>
          <div className="hero-product-float hero-product-float--left">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
              {featuredCopy.signal}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
              +22%
            </p>
            <p className="text-xs text-[var(--text-secondary)]">{featuredCopy.lift}</p>
          </div>
          <div className="hero-product-float hero-product-float--right">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)]">
              {featuredCopy.connected}
            </p>
            <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">
              75+
            </p>
            <p className="text-xs text-[var(--text-secondary)]">{featuredCopy.hotels}</p>
          </div>
        </>
      )}

      {/* Main card */}
      <div
        className="dashboard-mockup__card hero-product-card relative overflow-hidden rounded-[1.35rem] border border-white/70 bg-white/85 shadow-2xl shadow-indigo-950/10 backdrop-blur-xl"
        style={{
          transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        <div className="dashboard-mockup__shine" />

        {/* Window chrome */}
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] bg-white/80 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          <span className="min-w-0 flex-1 truncate text-center font-mono text-[10px] text-[var(--text-tertiary)]">
            {screenshot.title}
          </span>
          <span className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-700 sm:inline-flex">
            {featuredCopy.live}
          </span>
        </div>

        {/* Real screenshot */}
        <div className={`relative aspect-[16/10] overflow-hidden bg-white transition-opacity duration-200 ${isFading ? "opacity-35" : "opacity-100"}`}>
          <Image
            src={screenshot.src}
            alt={screenshot.title}
            width={1280}
            height={800}
            className="h-full w-full object-cover object-top"
            priority
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white/92 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="rounded-2xl border border-white/70 bg-white/88 p-3 shadow-lg shadow-slate-900/5 backdrop-blur">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-primary)]">
                {screenshot.metric}
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-[var(--text-secondary)]">
                {screenshot.note}
              </p>
            </div>
            <div className="hidden rounded-full border border-[var(--border-subtle)] bg-white/88 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-tertiary)] shadow-sm backdrop-blur md:block">
              {featuredCopy.synced}
            </div>
          </div>
        </div>
      </div>

      {showSwitcher && (
        <div className="hero-product-switcher mt-4 flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-white/70 bg-white/72 p-2 shadow-lg shadow-slate-900/5 backdrop-blur">
          {heroCycle.map((cycleVariant) => {
            const item = activeMap[cycleVariant];
            const isActive = cycleVariant === activeVariant;
            return (
              <button
                key={cycleVariant}
                type="button"
                onClick={() => selectVariant(cycleVariant)}
                className={`rounded-xl border px-3 py-2 font-mono text-[11px] transition-all duration-200 ${
                  isActive
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-lg shadow-indigo-500/20"
                    : "border-transparent bg-transparent text-[var(--text-tertiary)] hover:bg-white hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
