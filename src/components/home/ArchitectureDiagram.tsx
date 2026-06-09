"use client";

import { useEffect, useRef } from "react";
import {
  BarChart3,
  BedDouble,
  BrainCircuit,
  CalendarCheck,
  Megaphone,
  Network,
  TrendingUp,
  UsersRound,
  Zap,
} from "lucide-react";
import { useLocale } from "next-intl";

/* ------------------------------------------------------------------ */
/*  Copy                                                               */
/* ------------------------------------------------------------------ */

function useCopy() {
  const locale = useLocale();
  const th = locale === "th";
  return {
    eyebrow: th ? "สถาปัตยกรรมระบบ" : "SYSTEM ARCHITECTURE",
    headline: th ? "ทุกระบบเชื่อมกันเป็นหนึ่งเดียว" : "One connected stack.",
    body: th
      ? "ข้อมูลไหลถึงกันแบบ real-time — Rate Insight ส่งสัญญาณตลาดให้ RMS ตัดสินใจราคา แล้ว PMS กระจาย inventory ผ่าน Channel Manager ทั้งหมดจบในระบบเดียว"
      : "Data flows in real time — Rate Insight feeds the RMS, the RMS sets pricing, the PMS syncs inventory through the Channel Manager. One system, zero gaps.",
    revenue: th ? "รายได้โรงแรมของคุณ" : "Your Hotel Revenue",
    footer: th
      ? "Real-time · Data-driven · ผลลัพธ์ที่เห็นจริง"
      : "Real-time · Data-backed · Compounding",
    soon: th ? "เร็ว ๆ นี้" : "Soon",
    products: [
      {
        id: "rate-insight",
        label: "Rate Insight",
        desc: th ? "สัญญาณตลาด" : "Market signals",
        icon: BarChart3,
      },
      {
        id: "rms",
        label: "RMS",
        desc: th ? "ตัดสินใจราคา" : "Pricing engine",
        icon: TrendingUp,
      },
      {
        id: "pms",
        label: "PMS",
        desc: th ? "ศูนย์กลางงาน" : "Operations hub",
        icon: BedDouble,
      },
      {
        id: "channel-mgr",
        label: "Channel Manager",
        desc: th ? "กระจาย OTA" : "OTA distribution",
        icon: Network,
      },
      {
        id: "booking-engine",
        label: "Booking Engine",
        desc: th ? "เร็ว ๆ นี้" : "Coming soon",
        icon: CalendarCheck,
        muted: true,
      },
    ],
    support: [
      {
        id: "marketing",
        label: "Digital Marketing",
        desc: th ? "ดึง demand" : "Demand generation",
        icon: Megaphone,
      },
      {
        id: "consulting",
        label: "Consulting",
        desc: th ? "ทีม revenue" : "Revenue experts",
        icon: UsersRound,
      },
    ],
  };
}

/* ------------------------------------------------------------------ */
/*  Animated canvas — floating particles along paths                   */
/* ------------------------------------------------------------------ */

function useParticleCanvas(
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w: number;
    let h: number;

    /* ---------- particles ---------- */
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      size: number;
      color: string;
    }

    const particles: Particle[] = [];
    const COLORS = [
      "rgba(99,102,241,0.6)",
      "rgba(6,182,212,0.5)",
      "rgba(16,185,129,0.5)",
      "rgba(139,92,246,0.4)",
    ];

    function spawnParticle() {
      const edge = Math.random();
      let x: number, y: number, vx: number, vy: number;
      if (edge < 0.25) {
        x = Math.random() * w;
        y = 0;
        vx = (Math.random() - 0.5) * 0.4;
        vy = 0.15 + Math.random() * 0.3;
      } else if (edge < 0.5) {
        x = Math.random() * w;
        y = h;
        vx = (Math.random() - 0.5) * 0.4;
        vy = -(0.15 + Math.random() * 0.3);
      } else if (edge < 0.75) {
        x = 0;
        y = Math.random() * h;
        vx = 0.15 + Math.random() * 0.3;
        vy = (Math.random() - 0.5) * 0.4;
      } else {
        x = w;
        y = Math.random() * h;
        vx = -(0.15 + Math.random() * 0.3);
        vy = (Math.random() - 0.5) * 0.4;
      }
      particles.push({
        x,
        y,
        vx,
        vy,
        life: 0,
        maxLife: 260 + Math.random() * 220,
        size: 1 + Math.random() * 1.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = rect.width;
      h = rect.height;
      canvas!.width = w * dpr;
      canvas!.height = h * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function frame() {
      ctx!.clearRect(0, 0, w, h);

      // spawn
      if (particles.length < 40 && Math.random() < 0.12) spawnParticle();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;
        const alpha =
          p.life < 40
            ? p.life / 40
            : p.life > p.maxLife - 40
              ? (p.maxLife - p.life) / 40
              : 1;
        if (p.life > p.maxLife || p.x < -10 || p.x > w + 10 || p.y < -10 || p.y > h + 10) {
          particles.splice(i, 1);
          continue;
        }
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fillStyle = p.color.replace(/[\d.]+\)$/, `${alpha * 0.6})`);
        ctx!.fill();
      }

      // subtle connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx!.beginPath();
            ctx!.moveTo(particles[i].x, particles[i].y);
            ctx!.lineTo(particles[j].x, particles[j].y);
            ctx!.strokeStyle = `rgba(99,102,241,${0.06 * (1 - dist / 120)})`;
            ctx!.lineWidth = 0.5;
            ctx!.stroke();
          }
        }
      }

      animId = requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener("resize", resize);
    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef]);
}

/* ------------------------------------------------------------------ */
/*  SVG flowing-dot connection paths                                   */
/* ------------------------------------------------------------------ */

function FlowPaths() {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1000 600"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        {/* Gradient for paths */}
        <linearGradient id="pathGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(99,102,241,0)" />
          <stop offset="50%" stopColor="rgba(99,102,241,0.3)" />
          <stop offset="100%" stopColor="rgba(99,102,241,0)" />
        </linearGradient>
        <linearGradient id="pathGradV" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(99,102,241,0)" />
          <stop offset="50%" stopColor="rgba(6,182,212,0.25)" />
          <stop offset="100%" stopColor="rgba(99,102,241,0)" />
        </linearGradient>

        {/* Flowing dot */}
        <circle id="dot" r="3" fill="rgba(99,102,241,0.9)">
          <animate attributeName="r" values="2;3.5;2" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle id="dotCyan" r="3" fill="rgba(6,182,212,0.85)">
          <animate attributeName="r" values="2;3.5;2" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle id="dotGreen" r="3" fill="rgba(16,185,129,0.85)">
          <animate attributeName="r" values="2;3.5;2" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </defs>

      {/* Horizontal spine — top product row */}
      <path
        d="M100,95 L900,95"
        stroke="url(#pathGrad)"
        strokeWidth="1"
        strokeDasharray="6,8"
        opacity="0.5"
      />
      {/* flowing dots along spine */}
      <use href="#dot">
        <animateMotion dur="6s" repeatCount="indefinite" path="M100,95 L900,95" />
      </use>
      <use href="#dotCyan">
        <animateMotion dur="8s" repeatCount="indefinite" path="M900,95 L100,95" />
      </use>

      {/* Vertical drop — center to hub */}
      <path
        d="M500,120 C500,180 500,220 500,280"
        stroke="url(#pathGradV)"
        strokeWidth="1"
        strokeDasharray="4,6"
        opacity="0.4"
      />
      <use href="#dotCyan">
        <animateMotion dur="3s" repeatCount="indefinite" path="M500,120 C500,180 500,220 500,280" />
      </use>

      {/* Left diagonal — Rate Insight → hub */}
      <path
        d="M180,120 C220,200 400,260 500,300"
        stroke="rgba(99,102,241,0.15)"
        strokeWidth="1"
        strokeDasharray="4,8"
      />
      <use href="#dot">
        <animateMotion dur="4s" repeatCount="indefinite" path="M180,120 C220,200 400,260 500,300" />
      </use>

      {/* Right diagonal — Channel Mgr → hub */}
      <path
        d="M820,120 C780,200 600,260 500,300"
        stroke="rgba(99,102,241,0.15)"
        strokeWidth="1"
        strokeDasharray="4,8"
      />
      <use href="#dot">
        <animateMotion dur="5s" repeatCount="indefinite" path="M820,120 C780,200 600,260 500,300" />
      </use>

      {/* Hub → Revenue (down) */}
      <path
        d="M500,360 C500,400 500,440 500,490"
        stroke="rgba(16,185,129,0.2)"
        strokeWidth="1.5"
        strokeDasharray="4,6"
      />
      <use href="#dotGreen">
        <animateMotion dur="2.5s" repeatCount="indefinite" path="M500,360 C500,400 500,440 500,490" />
      </use>

      {/* Support left → hub */}
      <path
        d="M220,460 C300,400 400,350 480,320"
        stroke="rgba(99,102,241,0.12)"
        strokeWidth="1"
        strokeDasharray="4,8"
      />
      <use href="#dotCyan">
        <animateMotion dur="4.5s" repeatCount="indefinite" path="M220,460 C300,400 400,350 480,320" />
      </use>

      {/* Support right → hub */}
      <path
        d="M780,460 C700,400 600,350 520,320"
        stroke="rgba(99,102,241,0.12)"
        strokeWidth="1"
        strokeDasharray="4,8"
      />
      <use href="#dot">
        <animateMotion dur="5.5s" repeatCount="indefinite" path="M780,460 C700,400 600,350 520,320" />
      </use>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */

export default function ArchitectureDiagram() {
  const copy = useCopy();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useParticleCanvas(canvasRef);

  return (
    <section className="section">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[var(--accent-primary)] mb-3">
            {copy.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            {copy.headline}
          </h2>
          <p className="mt-4 text-[var(--text-secondary)] max-w-xl mx-auto">
            {copy.body}
          </p>
        </div>

        {/* Diagram container — dark */}
        <div className="arch-container relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] p-6 md:p-10 shadow-2xl shadow-indigo-950/20">
          {/* Particle canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none"
          />

          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-[0.07] pointer-events-none [background-image:linear-gradient(rgba(148,163,184,0.4)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.4)_1px,transparent_1px)] [background-size:48px_48px]" />

          {/* Radial glow from center */}
          <div className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(79,70,229,0.12),transparent_60%)] pointer-events-none" />

          {/* SVG flow paths */}
          <div className="absolute inset-0 pointer-events-none">
            <FlowPaths />
          </div>

          <div className="relative z-10">
            {/* ---- Row 1: Product nodes ---- */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4 mb-10">
              {copy.products.map((p, i) => {
                const Icon = p.icon;
                const isMuted = p.muted;
                return (
                  <div
                    key={p.id}
                    className={`arch-node group relative rounded-xl border p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                      isMuted
                        ? "border-slate-700/50 bg-slate-800/30 opacity-50"
                        : "border-slate-700/70 bg-slate-800/50 hover:border-indigo-500/50 hover:shadow-indigo-500/10"
                    }`}
                  >
                    {/* Glow dot top-right */}
                    {!isMuted && (
                      <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.6)] animate-pulse" />
                    )}
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`flex items-center justify-center w-9 h-9 rounded-lg ${
                          isMuted
                            ? "bg-slate-700/50 text-slate-500"
                            : "bg-indigo-500/15 text-indigo-400 group-hover:bg-indigo-500/25"
                        } transition-colors`}
                      >
                        <Icon size={18} />
                      </div>
                      <span className="font-mono text-[10px] text-slate-600 tracking-wider">
                        0{i + 1}
                      </span>
                    </div>
                    <p className={`text-sm font-semibold ${isMuted ? "text-slate-500" : "text-slate-100"}`}>
                      {p.label}
                    </p>
                    <p className={`mt-1 text-xs ${isMuted ? "text-slate-600" : "text-slate-400"}`}>
                      {p.desc}
                    </p>
                    {/* Data flow bar */}
                    {!isMuted && (
                      <div className="mt-4 h-[2px] rounded-full bg-slate-700 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 arch-flow-bar"
                          style={{ width: `${70 + i * 5}%` }}
                        />
                      </div>
                    )}
                    {isMuted && (
                      <span className="mt-3 inline-block font-mono text-[9px] uppercase tracking-wider text-slate-600 border border-slate-700 rounded-full px-2 py-0.5">
                        {copy.soon}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ---- Center: AI Core Hub ---- */}
            <div className="flex justify-center mb-10">
              <div className="relative">
                {/* Outer ring pulse */}
                <div className="absolute inset-0 -m-4 rounded-full border border-indigo-500/20 animate-ping" style={{ animationDuration: "3s" }} />
                <div className="absolute inset-0 -m-8 rounded-full border border-cyan-500/10 animate-ping" style={{ animationDuration: "4s" }} />

                {/* Main hub */}
                <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full flex items-center justify-center">
                  {/* Conic gradient ring */}
                  <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,rgba(99,102,241,0.3),rgba(6,182,212,0.3),rgba(16,185,129,0.3),rgba(139,92,246,0.3),rgba(99,102,241,0.3))] arch-spin" />
                  {/* Inner black circle */}
                  <div className="absolute inset-[3px] rounded-full bg-[#0B1120]" />
                  {/* Glow ring */}
                  <div className="absolute inset-[2px] rounded-full shadow-[inset_0_0_20px_rgba(99,102,241,0.15)]" />

                  <div className="relative flex flex-col items-center text-center">
                    <BrainCircuit size={28} className="text-cyan-400 mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-indigo-300">
                      AI Revenue Core
                    </p>
                    <div className="mt-1.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="font-mono text-[9px] text-emerald-400/80">Live</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ---- Row 3: Support + Revenue ---- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Support services */}
              <div className="space-y-3">
                {copy.support.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={s.id}
                      className="group rounded-xl border border-slate-700/60 bg-slate-800/40 p-4 backdrop-blur-sm transition-all duration-300 hover:border-indigo-500/40 hover:shadow-lg hover:shadow-indigo-500/5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                          <Icon size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-200">
                            {s.label}
                          </p>
                          <p className="text-[11px] text-slate-500">{s.desc}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Revenue — center */}
              <div className="flex items-center justify-center">
                <div className="relative w-full rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6 text-center backdrop-blur-sm shadow-lg shadow-emerald-900/10">
                  {/* Corner glow */}
                  <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />

                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                    <Zap size={20} />
                  </div>
                  <p className="font-mono text-sm font-semibold text-emerald-400">
                    {copy.revenue}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {copy.footer}
                  </p>

                  {/* Metric badges */}
                  <div className="mt-4 flex justify-center gap-3">
                    <div className="rounded-lg bg-slate-800/80 border border-slate-700/50 px-3 py-1.5">
                      <p className="font-mono text-lg font-bold text-emerald-400">+22%</p>
                      <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider">RevPAR</p>
                    </div>
                    <div className="rounded-lg bg-slate-800/80 border border-slate-700/50 px-3 py-1.5">
                      <p className="font-mono text-lg font-bold text-cyan-400">75+</p>
                      <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider">Hotels</p>
                    </div>
                    <div className="rounded-lg bg-slate-800/80 border border-slate-700/50 px-3 py-1.5">
                      <p className="font-mono text-lg font-bold text-indigo-400">24/7</p>
                      <p className="font-mono text-[9px] text-slate-500 uppercase tracking-wider">Active</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Live signals */}
              <div className="space-y-3">
                {[
                  { label: "Live demand signals", value: "+18%", color: "indigo" },
                  { label: "Price decisions", value: "24/7", color: "cyan" },
                ].map((signal) => (
                  <div
                    key={signal.label}
                    className="rounded-xl border border-slate-700/60 bg-slate-800/40 p-4 backdrop-blur-sm"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      {signal.label}
                    </p>
                    <p
                      className={`mt-1 font-mono text-2xl font-bold ${
                        signal.color === "cyan" ? "text-cyan-400" : "text-indigo-400"
                      }`}
                    >
                      {signal.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
