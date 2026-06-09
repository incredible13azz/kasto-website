"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import {
  BarChart3,
  Building2,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const productsEn = [
  {
    key: "pms",
    label: "PMS",
    icon: Building2,
    screens: [
      {
        src: "/images/screenshots/pms-dashboard.png",
        title: "Dashboard",
        desc: "Real-time occupancy, revenue charts, and booking overview at a glance",
      },
      {
        src: "/images/screenshots/pms-calendar.png",
        title: "Calendar & Reservations",
        desc: "Color-coded room grid — drag to extend stays, click to check in",
      },
      {
        src: "/images/screenshots/pms-portfolio.png",
        title: "Multi-Property",
        desc: "Manage multiple properties from a single login",
      },
    ],
  },
  {
    key: "rms",
    label: "RMS",
    icon: BarChart3,
    screens: [
      {
        src: "/images/screenshots/rms-recommendation.png",
        title: "Rate Recommendations",
        desc: "AI-driven pricing suggestions based on occupancy bands and demand",
      },
      {
        src: "/images/screenshots/rms-pricing.png",
        title: "Pricing Configuration",
        desc: "Set occupancy bands, floor/ceiling rates, and channel rules",
      },
    ],
  },
  {
    key: "rate-insight",
    label: "Rate Insight",
    icon: Search,
    screens: [
      {
        src: "/images/screenshots/rate-insight.png",
        title: "Competitive Intelligence",
        desc: "Track competitor rates across a full month with comp set analysis",
      },
    ],
  },
];

const productsTh = [
  {
    key: "pms",
    label: "PMS",
    icon: Building2,
    screens: [
      {
        src: "/images/screenshots/pms-dashboard.png",
        title: "แดชบอร์ด",
        desc: "เห็น occupancy, รายได้ และภาพรวม booking ได้ทันทีในหน้าเดียว",
      },
      {
        src: "/images/screenshots/pms-calendar.png",
        title: "ปฏิทินและการจอง",
        desc: "ตารางห้องแบบสีชัดเจน ลากเพื่อขยายวันพัก หรือกดเพื่อเช็กอินได้เร็ว",
      },
      {
        src: "/images/screenshots/pms-portfolio.png",
        title: "หลายโรงแรม",
        desc: "ดูแลหลาย property ได้จาก login เดียว เหมาะกับทีมที่บริหาร portfolio",
      },
    ],
  },
  {
    key: "rms",
    label: "RMS",
    icon: BarChart3,
    screens: [
      {
        src: "/images/screenshots/rms-recommendation.png",
        title: "คำแนะนำราคา",
        desc: "แนะนำราคาจาก occupancy, pickup และสัญญาณ demand ที่เปลี่ยนจริง",
      },
      {
        src: "/images/screenshots/rms-pricing.png",
        title: "ตั้งค่ากรอบราคา",
        desc: "กำหนด band ราคา floor/ceiling และกฎของแต่ละช่องทางได้ชัดเจน",
      },
    ],
  },
  {
    key: "rate-insight",
    label: "Rate Insight",
    icon: Search,
    screens: [
      {
        src: "/images/screenshots/rate-insight.png",
        title: "ข้อมูลราคาคู่แข่ง",
        desc: "ติดตามราคาคู่แข่งรายเดือนได้พร้อม compset analysis เพื่อปรับราคาเร็วขึ้น",
      },
    ],
  },
];

export default function ProductShowcase() {
  const locale = useLocale();
  const products = locale === "th" ? productsTh : productsEn;
  const [activeProduct, setActiveProduct] = useState(0);
  const [activeScreen, setActiveScreen] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 2, y: -1 });

  const currentProduct = products[activeProduct];
  const currentScreen = currentProduct.screens[activeScreen];
  const totalScreens = products.reduce((sum, p) => sum + p.screens.length, 0);

  // Flat index for progress indicator
  let flatIndex = 0;
  for (let i = 0; i < activeProduct; i++) {
    flatIndex += products[i].screens.length;
  }
  flatIndex += activeScreen;

  const goToNext = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveScreen((prev) => {
        const product = products[activeProduct];
        if (prev < product.screens.length - 1) {
          return prev + 1;
        } else {
          // Move to next product
          setActiveProduct((pp) => (pp + 1) % products.length);
          return 0;
        }
      });
      setIsTransitioning(false);
    }, 150);
  }, [activeProduct, products]);

  const goToPrev = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveScreen((prev) => {
        if (prev > 0) {
          return prev - 1;
        } else {
          // Move to prev product
          const prevProduct =
            (activeProduct - 1 + products.length) % products.length;
          setActiveProduct(prevProduct);
          return products[prevProduct].screens.length - 1;
        }
      });
      setIsTransitioning(false);
    }, 150);
  }, [activeProduct, products]);

  // Auto-play
  useEffect(() => {
    autoPlayRef.current = setInterval(goToNext, 5000);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [goToNext]);

  function resetAutoPlay() {
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(goToNext, 5000);
  }

  function selectProduct(index: number) {
    if (index === activeProduct) return;
    setIsTransitioning(true);
    resetAutoPlay();
    setTimeout(() => {
      setActiveProduct(index);
      setActiveScreen(0);
      setIsTransitioning(false);
    }, 150);
  }

  function selectScreen(index: number) {
    if (index === activeScreen) return;
    setIsTransitioning(true);
    resetAutoPlay();
    setTimeout(() => {
      setActiveScreen(index);
      setIsTransitioning(false);
    }, 150);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ x: y * -4 + 1, y: x * 5 });
  }

  function handlePointerLeave() {
    setTilt({ x: 2, y: -1 });
  }

  return (
    <div className="space-y-6">
      {/* Product tabs */}
      <div className="flex items-center justify-center gap-1.5 flex-wrap">
        {products.map((product, i) => {
          const Icon = product.icon;
          const isActive = i === activeProduct;
          return (
            <button
              key={product.key}
              onClick={() => selectProduct(i)}
              className={`
                group flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300
                ${
                  isActive
                    ? "bg-[var(--accent-primary)] text-white shadow-lg shadow-indigo-500/25"
                    : "bg-white text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]/30 hover:text-[var(--text-primary)] hover:shadow-sm"
                }
              `}
            >
              <Icon
                size={16}
                className={
                  isActive
                    ? "text-white/80"
                    : "text-[var(--text-tertiary)] group-hover:text-[var(--accent-primary)]"
                }
              />
              {product.label}
            </button>
          );
        })}
      </div>

      {/* Screenshot viewer */}
      <div
        ref={containerRef}
        className="relative max-w-4xl mx-auto"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {/* Glow */}
        <div className="absolute inset-0 bg-indigo-500/8 blur-3xl scale-95 rounded-3xl pointer-events-none" />

        {/* Main card */}
        <div
          className="relative bg-white border border-[var(--border-subtle)] rounded-2xl overflow-hidden shadow-2xl shadow-slate-300/40 transition-transform duration-300"
          style={{
            transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          {/* Shine overlay */}
          <div className="dashboard-mockup__shine" />

          {/* Window chrome */}
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 text-[10px] font-mono text-[var(--text-tertiary)] flex-1 text-center">
              Kasto {currentProduct.label} — {currentScreen.title}
            </span>
          </div>

          {/* Screenshot */}
          <div className="relative">
            <div
              className={`transition-opacity duration-300 ${
                isTransitioning ? "opacity-0" : "opacity-100"
              }`}
            >
              <Image
                src={currentScreen.src}
                alt={`${currentProduct.label} — ${currentScreen.title}`}
                width={1280}
                height={800}
                className="w-full h-auto"
                priority
              />
            </div>

            {/* Nav arrows */}
            <button
              onClick={() => {
                goToPrev();
                resetAutoPlay();
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-[var(--border-subtle)] shadow-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white transition-all opacity-0 group-hover:opacity-100 hover:!opacity-100 focus:opacity-100"
              aria-label="Previous"
              style={{ opacity: 0.7 }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.opacity = "1")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.opacity = "0.7")
              }
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => {
                goToNext();
                resetAutoPlay();
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm border border-[var(--border-subtle)] shadow-lg flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white transition-all"
              aria-label="Next"
              style={{ opacity: 0.7 }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.opacity = "1")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.opacity = "0.7")
              }
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom info bar */}
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 px-2">
        {/* Screen description */}
        <div
          className={`text-center md:text-left transition-opacity duration-300 ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {currentScreen.title}
          </p>
          <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
            {currentScreen.desc}
          </p>
        </div>

        {/* Screen selector dots + sub-tabs */}
        <div className="flex items-center gap-3">
          {/* Sub-screen pills (if more than 1 screen in this product) */}
          {currentProduct.screens.length > 1 && (
            <div className="flex items-center gap-1 bg-[var(--bg-secondary)] rounded-lg p-1 border border-[var(--border-subtle)]">
              {currentProduct.screens.map((screen, i) => (
                <button
                  key={i}
                  onClick={() => selectScreen(i)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all duration-200 ${
                    i === activeScreen
                      ? "bg-white text-[var(--text-primary)] shadow-sm"
                      : "text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  {screen.title}
                </button>
              ))}
            </div>
          )}

          {/* Global progress dots */}
          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalScreens }).map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-300 ${
                  i === flatIndex
                    ? "w-5 h-1.5 bg-[var(--accent-primary)]"
                    : "w-1.5 h-1.5 bg-[var(--border-default)]"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
