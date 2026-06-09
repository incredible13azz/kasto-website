"use client";

import Image from "next/image";

type HotelLogo = {
  name: string;
  logo?: string;
  compact?: string;
  className?: string;
};

const HOTEL_LOGOS: HotelLogo[] = [
  { name: "Krabi Resort", compact: "KRABI RESORT" },
  {
    name: "Phuvaree Resort",
    logo: "/images/logos/phuvaree-resort.png",
    className: "max-h-11",
  },
  { name: "The Narathiwas Hotel & Residence Sathorn Bangkok", compact: "THE NARATHIWAS" },
  {
    name: "PAMA Khaoyai Lifestyle Pool Villas",
    logo: "/images/logos/pama-khaoyai.webp",
    className: "max-h-9",
  },
  { name: "Estella Khaoyai", compact: "ESTELLA KHAOYAI" },
  {
    name: "Estella Phuket",
    logo: "/images/logos/estella-phuket.png",
    className: "max-h-10",
  },
  {
    name: "The GEMS MINING Pool Villas Pattaya",
    logo: "/images/logos/the-gems.png",
    className: "max-h-11",
  },
  {
    name: "Hotel Once Bangkok",
    logo: "/images/logos/hotel-once.png",
    className: "max-h-12",
  },
  {
    name: "Baan Tuk Din Hotel",
    logo: "/images/logos/baan-tuk-din.png",
    className: "max-h-8",
  },
  {
    name: "Go Hotel - CPN",
    logo: "/images/logos/go-hotel.png",
    className: "max-h-12",
  },
];

function HotelMark({ hotel }: { hotel: HotelLogo }) {
  return (
    <div
      className="group flex h-20 w-[13.5rem] flex-shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-white/80 px-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]/30 hover:shadow-lg hover:shadow-indigo-950/10"
      title={hotel.name}
    >
      {hotel.logo ? (
        <Image
          src={hotel.logo}
          alt={`${hotel.name} logo`}
          width={220}
          height={80}
          className={`h-auto w-auto max-w-[10.5rem] object-contain opacity-75 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 ${hotel.className ?? "max-h-10"}`}
        />
      ) : (
        <p className="text-center font-semibold uppercase leading-tight tracking-[0.12em] text-[15px] text-[var(--text-tertiary)] opacity-80 transition duration-300 group-hover:text-[var(--text-primary)] group-hover:opacity-100">
          {hotel.compact ?? hotel.name}
        </p>
      )}
    </div>
  );
}

export default function LogoWall() {
  const strip = [...HOTEL_LOGOS, ...HOTEL_LOGOS];

  return (
    <div className="relative overflow-hidden py-4">
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-20 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-20 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />

      <div className="logo-wall-track flex items-center gap-4 whitespace-nowrap">
        {strip.map((hotel, index) => (
          <HotelMark key={`${hotel.name}-${index}`} hotel={hotel} />
        ))}
      </div>

      <style>{`
        @keyframes logo-wall-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .logo-wall-track {
          animation: logo-wall-marquee 42s linear infinite;
        }

        .logo-wall-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
