"use client";

import Image from "next/image";

interface AuraShowcaseCardProps {
  index: number;
  gclid?: string;
}

export default function AuraShowcaseCard({ index, gclid }: AuraShowcaseCardProps) {
  const basePartnerUrl = "https://out.com/offer";
  const partnerUrl = gclid 
    ? `${basePartnerUrl}${gclid}`
    : basePartnerUrl;
  // Rating logic: start at 10, decrease by 0.1 until 9.5.
  const calculateRating = (idx: number) => {
    const r = 10 - (idx * 0.1);
    return r >= 9.5 ? r : 9.5;
  };

  const calculateStars = (idx: number) => {
    const pos = idx + 1;
    if (pos <= 3) return 5;
    if (pos <= 7) return 4.5;
    return 4;
  };

  const rating = calculateRating(index).toFixed(1);
  const stars = calculateStars(index);

  const renderStars = () => {
    const starElements = [];
    const fullStars = Math.floor(stars);
    const hasHalfStar = stars % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      starElements.push(
        <svg key={`full-${i}`} className="w-4 h-4 text-cyber-cyan drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    if (hasHalfStar) {
      starElements.push(
        <svg key="half" className="w-4 h-4 text-cyber-cyan drop-shadow-[0_0_5px_rgba(0,240,255,0.8)]" fill="currentColor" viewBox="0 0 20 20">
          <defs>
            <linearGradient id="half-star">
              <stop offset="50%" stopColor="currentColor" />
              <stop offset="50%" stopColor="transparent" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          <path fill="url(#half-star)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    const emptyStars = 5 - Math.ceil(stars);
    for (let i = 0; i < emptyStars; i++) {
      starElements.push(
        <svg key={`empty-${i}`} className="w-4 h-4 text-cyber-text/20" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      );
    }

    return starElements;
  };

  return (
    <a href={partnerUrl} id="showcase" className="block relative w-full max-w-sm mx-auto group">
      {/* Outer Glow */}
      <div className="absolute -inset-0.5 bg-gradient-to-br from-cyber-cyan to-cyber-magenta rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
      
      <div className="relative glass-panel rounded-2xl p-6 flex flex-col items-center border border-cyber-cyan/30 bg-cyber-bg/80 overflow-hidden">
        
        {/* Top Section: Logo & Name */}
        <div className="flex items-center w-full gap-4 mb-6">
          <div className="relative w-16 h-16 rounded-xl glass-panel-cyan flex items-center justify-center p-2 shrink-0">
            <Image src="/logo.svg" alt="Victoresse" width={48} height={48} className="drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]" />
          </div>
          <div className="flex flex-col">
            <h2 className="font-syne text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-cyber-cyan">
              VICTORESSE
            </h2>
            <p className="font-space text-xs text-cyber-magenta uppercase tracking-widest">
              Paris Sportifs
            </p>
          </div>
        </div>

        {/* Rating Section */}
        <div className="w-full flex justify-between items-center mb-6 py-3 border-y border-cyber-cyan/10">
          <div className="flex flex-col">
            <span className="font-space text-[10px] text-cyber-text/60 uppercase tracking-widest mb-1">Note Globale</span>
            <div className="flex gap-1">
              {renderStars()}
            </div>
          </div>
          <div className="flex items-end gap-1">
            <span className="font-syne text-3xl font-black text-white text-glow-cyan leading-none">{rating}</span>
            <span className="font-space text-xs text-cyber-text/50 mb-1">/10</span>
          </div>
        </div>

        {/* Bonus / Offer */}
        <div className="w-full bg-cyber-purple/30 border border-cyber-magenta/20 rounded-lg p-4 mb-6 text-center">
          <p className="font-space text-xs text-cyber-text/70 uppercase tracking-wider mb-1">Bonus de Bienvenue Exclusif</p>
          <p className="font-syne text-lg font-bold text-cyber-magenta text-glow-magenta">
            JUSQU&apos;À 100 €
          </p>
          <p className="font-space text-xs text-white/80 mt-1">+ Paris Gratuits</p>
        </div>

        {/* Features & Pros */}
        <div className="w-full mb-6">
          <ul className="space-y-2">
            {[
              "Licence ANJ vérifiée",
              "Retraits rapides",
              "Support client 24/7",
            ].map((pro, i) => (
              <li key={i} className="flex items-center text-sm font-space text-cyber-text/90">
                <svg className="w-4 h-4 mr-2 text-cyber-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {pro}
              </li>
            ))}
          </ul>
        </div>

        {/* Small Feature List / Tags */}
        <div className="w-full flex flex-wrap gap-2 mb-8">
          {["Football", "Tennis", "Live", "Cash-out"].map((tag, i) => (
            <span key={i} className="px-2 py-1 rounded bg-cyber-cyan/10 border border-cyber-cyan/20 text-[10px] font-space text-cyber-cyan uppercase">
              {tag}
            </span>
          ))}
        </div>

      </div>
    </a>
  );
}
