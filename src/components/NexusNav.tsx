"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function NexusNav() {
  const [active, setActive] = useState("home");

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-[400px]">
      <nav className="glass-panel-cyan rounded-full px-6 py-3 flex items-center justify-between">
        <Link 
          href="#home" 
          onClick={() => setActive("home")}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${active === "home" ? "text-cyber-cyan text-glow-cyan scale-110" : "text-cyber-text/70 hover:text-cyber-text"}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
          <span className="text-[10px] font-space tracking-widest uppercase">Accueil</span>
        </Link>
        
        <Link 
          href="#showcase" 
          onClick={() => setActive("showcase")}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${active === "showcase" ? "text-cyber-magenta text-glow-magenta scale-110" : "text-cyber-text/70 hover:text-cyber-text"}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          <span className="text-[10px] font-space tracking-widest uppercase">Paris</span>
        </Link>

        <div className="relative -top-6 w-14 h-14 rounded-full glass-panel flex items-center justify-center shadow-[0_0_20px_var(--magenta-glow)] border-cyber-magenta/50 bg-[#0d0614]">
          <Image src="/logo.svg" alt="Victoresse" width={32} height={32} className="drop-shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
        </div>

        <Link 
          href="#features" 
          onClick={() => setActive("features")}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${active === "features" ? "text-cyber-cyan text-glow-cyan scale-110" : "text-cyber-text/70 hover:text-cyber-text"}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
          <span className="text-[10px] font-space tracking-widest uppercase">Avantages</span>
        </Link>

        <Link 
          href="#faq" 
          onClick={() => setActive("faq")}
          className={`flex flex-col items-center gap-1 transition-all duration-300 ${active === "faq" ? "text-cyber-magenta text-glow-magenta scale-110" : "text-cyber-text/70 hover:text-cyber-text"}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-[10px] font-space tracking-widest uppercase">FAQ</span>
        </Link>
      </nav>
    </div>
  );
}
