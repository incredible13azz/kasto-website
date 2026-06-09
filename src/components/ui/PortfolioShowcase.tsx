"use client";

import { useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

interface Project {
  name: string;
  type: string;
  url: string;
  screens: { src: string; label: string }[];
}

const projects: Project[] = [
  {
    name: "NORMA Hotel Sathorn",
    type: "Boutique Hotel · Bangkok",
    url: "https://broad-dew-d30f.thanyatorn-can.workers.dev/",
    screens: [
      { src: "/images/portfolio/norma-hero.png", label: "Hero & Lobby" },
      { src: "/images/portfolio/norma-story.png", label: "Brand Story" },
      { src: "/images/portfolio/norma-rooms.png", label: "Room Showcase" },
    ],
  },
];

const copyEn = {
  eyebrow: "OUR DESIGN WORK",
  headline: "Websites we build for our hotels.",
  body: "Every Kasto client gets a conversion-optimised website — designed, built, and managed by our team. Real examples, live in production.",
  visitSite: "Visit live site",
};

const copyTh = {
  eyebrow: "ผลงานออกแบบ",
  headline: "เว็บไซต์ที่เราสร้างให้โรงแรม",
  body: "ลูกค้า Kasto ทุกรายได้เว็บไซต์ที่ออกแบบเพื่อเพิ่ม direct booking — ดีไซน์ พัฒนา และดูแลโดยทีมเรา ตัวอย่างจริงที่ใช้งานอยู่",
  visitSite: "เยี่ยมชมเว็บไซต์",
};

export default function PortfolioShowcase() {
  const locale = useLocale();
  const copy = locale === "th" ? copyTh : copyEn;
  const [activeProject] = useState(0);
  const [activeScreen, setActiveScreen] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const project = projects[activeProject];
  const screen = project.screens[activeScreen];

  function goTo(index: number) {
    if (index === activeScreen) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveScreen(index);
      setIsTransitioning(false);
    }, 150);
  }

  function goPrev() {
    const prev = activeScreen === 0 ? project.screens.length - 1 : activeScreen - 1;
    goTo(prev);
  }

  function goNext() {
    const next = (activeScreen + 1) % project.screens.length;
    goTo(next);
  }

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

        {/* Project card */}
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xl shadow-slate-200/40 overflow-hidden">
            {/* Browser chrome */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-400/70" />
                <span className="w-3 h-3 rounded-full bg-amber-400/70" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="flex items-center gap-2 px-4 py-1 rounded-lg bg-white border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-tertiary)] max-w-sm w-full justify-center">
                  <span className="text-emerald-500 text-[9px]">&#9679;</span>
                  {project.url.replace("https://", "")}
                </div>
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-[11px] text-[var(--accent-primary)] hover:underline"
              >
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Screenshot area */}
            <div className="relative group">
              <div
                className={`transition-opacity duration-300 ${
                  isTransitioning ? "opacity-0" : "opacity-100"
                }`}
              >
                <Image
                  src={screen.src}
                  alt={`${project.name} — ${screen.label}`}
                  width={1440}
                  height={900}
                  className="w-full h-auto"
                  priority
                />
              </div>

              {/* Nav arrows */}
              {project.screens.length > 1 && (
                <>
                  <button
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-[var(--border-subtle)] shadow-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={goNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-[var(--border-subtle)] shadow-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                    aria-label="Next"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Bottom bar — project info + screen selector */}
          <div className="mt-5 flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Project info */}
            <div className="flex items-center gap-4">
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {project.name}
                </h3>
                <p className="text-xs text-[var(--text-tertiary)]">
                  {project.type}
                </p>
              </div>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[var(--accent-primary)] border border-[var(--accent-primary)]/30 rounded-lg hover:bg-indigo-50 transition-colors"
              >
                <ExternalLink size={12} />
                {copy.visitSite}
              </a>
            </div>

            {/* Screen tabs + dots */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-[var(--bg-secondary)] rounded-lg p-1 border border-[var(--border-subtle)]">
                {project.screens.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`px-3 py-1.5 rounded-md text-[11px] font-medium transition-all duration-200 ${
                      i === activeScreen
                        ? "bg-white text-[var(--text-primary)] shadow-sm"
                        : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
