import React from "react";

export const FutureShowcase = ({ gclid }: { gclid?: string }) => {
  const basePartnerUrl = "https://out.com/offer";
  const partnerUrl = gclid 
    ? `${basePartnerUrl}${gclid}`
    : basePartnerUrl;

  return (
    <section className="relative md:min-h-[50vh] flex flex-col items-center justify-center py-6 md:py-12 px-4 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[var(--magenta)] rounded-full mix-blend-screen filter blur-[100px] opacity-30 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--cyan)] rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>

      <div className="z-10 text-center max-w-7xl mx-auto flex flex-col items-center">
        <div className="inline-block mb-4 px-4 py-1 rounded-full glass-panel-cyan text-xs font-space tracking-widest text-[var(--cyan)] uppercase">
          Paris Sportifs en France
        </div>
        
        <h1 className="font-syne text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
          Pariez sur le <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] text-glow-cyan">
            Sport en Ligne
          </span>
        </h1>
        
        <p className="font-space text-sm md:text-xl text-gray-300 max-w-2xl leading-relaxed">
          Victoresse vous guide vers les meilleurs sites de paris sportifs agréés ANJ. 
          Profitez de bonus exclusifs, de cotes compétitives et de paris en direct sur le football, le tennis et bien plus.
        </p>

      </div>
    </section>
  );
};
