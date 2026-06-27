import Image from "next/image";

export default function CyberHero() {
  return (
    <section id="home" className="relative w-full pt-16 pb-10 px-4 flex flex-col items-center justify-center overflow-hidden min-h-[50vh]">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-cyber-magenta/20 rounded-full blur-[80px] -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-cyber-cyan/20 rounded-full blur-[60px] -z-10"></div>

      <div className="text-center z-10 flex flex-col items-center max-w-7xl mx-auto">
        <div className="relative w-24 h-24 mb-6 animate-pulse">
          <Image src="/logo.svg" alt="Victoresse Hub" fill className="object-contain" />
        </div>
        
        <h1 className="font-syne text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan via-white to-cyber-magenta mb-4">
          VICTORESSE
        </h1>
        
        <p className="font-space text-sm md:text-base text-cyber-text/80 max-w-[280px] md:max-w-md mx-auto leading-relaxed mb-8">
          Votre destination pour les paris sportifs en France. Cotes compétitives, bonus exclusifs et opérateurs agréés ANJ.
        </p>
        
        <a href="#showcase" className="relative inline-flex group">
          <div className="absolute transition-all duration-1000 opacity-70 -inset-px bg-gradient-to-r from-cyber-cyan to-cyber-magenta rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt"></div>
          <button className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-bold text-white transition-all duration-200 bg-cyber-bg border border-cyber-cyan/30 font-space rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyber-cyan">
            VOIR L&apos;OFFRE
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </button>
        </a>
      </div>
    </section>
  );
}
