import React from "react";
import Image from "next/image";

export interface BrandData {
  rank: number;
  name: string;
  logoSrc: string;
  partnerUrl: string;
  rating: string;
  stars: number;
  views: number;
  offerLabel: string;
  offerText: string;
  specialRibbon?: string;
}

interface CyberPanelProps {
  brand: BrandData;
  gclid?: string;
}

function StarRating({ count, id }: { count: number; id: string }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => {
        const isHalf = i + 0.5 === count;
        const isFilled = i < Math.floor(count);
        return (
          <svg key={i} className="w-[18px] h-[18px]" viewBox="0 0 24 24">
            {isHalf && (
              <defs>
                <linearGradient id={`star-half-${id}-${i}`}>
                  <stop offset="50%" stopColor="#f5c518" />
                  <stop offset="50%" stopColor="#d1d5db" />
                </linearGradient>
              </defs>
            )}
            <path
              fill={isHalf ? `url(#star-half-${id}-${i})` : isFilled ? "#f5c518" : "#d1d5db"}
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            />
          </svg>
        );
      })}
    </div>
  );
}

function ViewsCount({ count }: { count: string }) {
  return (
    <div className="flex items-center gap-1 text-[#8b849c]">
      <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
        <path
          fillRule="evenodd"
          d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
          clipRule="evenodd"
        />
      </svg>
      <span className="font-space text-[11px] whitespace-nowrap">Vues ({count})</span>
    </div>
  );
}

export const CyberPanel: React.FC<CyberPanelProps> = ({ brand, gclid }) => {
  const partnerUrl = gclid
    ? `${brand.partnerUrl}${gclid}`
    : brand.partnerUrl;

  const formattedViews = brand.views.toLocaleString("fr-FR");

  return (
    <a
      href={partnerUrl}
      className="group relative block w-full max-w-7xl mx-auto mb-4 last:mb-0"
    >
      <div className="relative rounded-2xl overflow-hidden bg-[#f4f2f8] shadow-[0_4px_24px_rgba(0,0,0,0.35)] border border-white/10 min-h-[130px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_32px_rgba(0,240,255,0.15)] [color-scheme:light]">
        {/* Rank badge */}
        <div className="absolute top-0 left-0 z-30 flex items-center justify-center w-9 h-9 bg-gradient-to-br from-[var(--cyan)] to-[var(--deep-purple-light)] text-white font-syne font-bold text-base rounded-br-xl shadow-[0_0_10px_var(--cyan-glow)]">
          {brand.rank}
        </div>

        {/* Special ribbon */}
        {brand.specialRibbon && (
          <div className="absolute top-0 left-9 z-20 pointer-events-none">
            <div className="bg-gradient-to-r from-[var(--cyan)] to-[var(--deep-purple-light)] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-br-lg shadow-[0_0_12px_var(--cyan-glow)]">
              {brand.specialRibbon}
            </div>
          </div>
        )}

        {/* Mobile layout */}
        <div className="sm:hidden flex flex-col">
          {/* Top: logo left | rating + stars right */}
          <div
            className={`flex border-b border-[#d8d4e4] ${brand.specialRibbon ? "pt-12" : "pt-10"}`}
          >
            <div className="flex flex-1 items-center justify-center px-4 py-4 min-w-0">
              <Image
                src={brand.logoSrc}
                alt={brand.name}
                width={280}
                height={112}
                unoptimized
                className="w-full max-w-[190px] h-auto max-h-[84px] object-contain"
              />
            </div>

            <div className="flex flex-col items-center justify-center gap-2 px-4 py-4 border-l border-[#d8d4e4] shrink-0 min-w-[118px]">
              <span className="font-space text-[11px] text-[#8b849c] whitespace-nowrap">
                Notre note
              </span>
              <span className="font-syne text-2xl font-extrabold leading-none text-[var(--deep-purple-light)]">
                {brand.rating}
              </span>
              <StarRating count={brand.stars} id={`mobile-${brand.rank}`} />
              <ViewsCount count={formattedViews} />
            </div>
          </div>

          {/* Bottom: bonus text + CTA */}
          <div className="flex flex-col px-5 py-4 gap-4">
            <div className="text-center">
              <span className="font-space text-[11px] text-[#8b849c] mb-1 block">
                {brand.offerLabel}
              </span>
              <p className="font-syne font-bold text-[#1a1028] text-sm leading-snug">
                {brand.offerText}
              </p>
            </div>

            <div className="w-full py-4 rounded-xl bg-gradient-to-r from-[var(--cyan)] to-[var(--deep-purple-light)] text-white text-center font-syne font-bold text-base uppercase tracking-wide transition-all duration-300 group-hover:from-[var(--magenta)] group-hover:to-[var(--deep-purple-light)]">
              Voir L&apos;offre
            </div>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="hidden sm:flex sm:flex-row sm:items-stretch">
          <div className="relative flex items-center justify-center sm:w-[220px] shrink-0 px-4 py-4 border-r border-[#d8d4e4]">
            <Image
              src={brand.logoSrc}
              alt={brand.name}
              width={280}
              height={112}
              unoptimized
              className="w-full max-w-[200px] h-auto max-h-[84px] object-contain p-3 mt-3"
            />
          </div>

          <div className="flex flex-col items-center justify-center px-4 sm:w-[92px] shrink-0 border-r border-[#d8d4e4]">
            <span className="font-space text-[11px] text-[#8b849c] mb-0.5 whitespace-nowrap text-center">
              Notre note
            </span>
            <span className="font-syne text-[1.85rem] font-extrabold leading-none text-[var(--deep-purple-light)] group-hover:text-[var(--cyan)] transition-colors text-center">
              {brand.rating}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center px-5 sm:w-[128px] shrink-0 border-r border-[#d8d4e4]">
            <StarRating count={brand.stars} id={`desktop-${brand.rank}`} />
            <div className="mt-2 text-center">
              <ViewsCount count={formattedViews} />
              <span className="inline-block font-space text-[11px] font-bold text-[var(--deep-purple-light)] underline underline-offset-2 mt-1.5 uppercase tracking-wide group-hover:text-[var(--magenta)] transition-colors">
                En bref
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center flex-1 px-5 py-3 text-center min-w-0 border-r border-[#d8d4e4]">
            <span className="font-space text-[11px] text-[#8b849c] mb-1">
              {brand.offerLabel}
            </span>
            <p className="font-syne font-bold text-[#1a1028] text-[15px] leading-snug">
              {brand.offerText}
            </p>
          </div>

          <div className="flex items-stretch w-[155px] shrink-0">
            <div className="flex flex-1 items-center justify-center px-5 bg-gradient-to-r from-[var(--cyan)] to-[var(--deep-purple-light)] text-white font-syne font-bold text-base uppercase tracking-wide transition-all duration-300 group-hover:from-[var(--magenta)] group-hover:to-[var(--deep-purple-light)]">
              Voir L&apos;offre
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};

export const BRAND_CARDS: BrandData[] = [
  {
    rank: 1,
    name: "UNIBET",
    logoSrc: "/unibet.png",
    partnerUrl: "https://www.unibet.fr/",
    rating: "9,9",
    stars: 5,
    views: 1062,
    offerLabel: "Offre de bienvenue",
    offerText: "1er Pari Doublé Recevez Jusqu'à 100€ de Bonus*",
    specialRibbon: "Offre Spéciale Mondial",
  },
  {
    rank: 2,
    name: "PMU Play",
    logoSrc: "/pmu-play.png",
    partnerUrl: "https://www.pmu.fr/",
    rating: "9,8",
    stars: 5,
    views: 892,
    offerLabel: "Bonus d'inscription",
    offerText: "Jusqu'à 100€ de bonus de bienvenue versés en cash",
  },
];
