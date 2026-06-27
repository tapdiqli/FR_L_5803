"use client";

import { useState } from "react";

export default function FAQPanel() {
  const faqs = [
    {
      q: "Qu'est-ce qui différencie Victoresse des autres comparateurs ?",
      a: "Victoresse analyse en profondeur les opérateurs agréés ANJ en France. Nous évaluons les cotes, les bonus, la rapidité des retraits et l'expérience utilisateur pour vous recommander les meilleurs sites de paris."
    },
    {
      q: "Mes données personnelles sont-elles protégées ?",
      a: "Oui. Les opérateurs que nous recommandons sont soumis à la réglementation française et utilisent un chiffrement SSL. Vos informations bancaires et personnelles sont protégées conformément au RGPD."
    },
    {
      q: "Y a-t-il des frais cachés sur les paris ?",
      a: "Non. Les sites agréés ANJ affichent leurs conditions de bonus de manière transparente. Les retraits peuvent parfois être soumis à des délais ou des montants minimums, toujours indiqués clairement."
    },
    {
      q: "Puis-je parier depuis mon mobile ?",
      a: "Absolument. Tous les opérateurs recommandés proposent une application mobile ou un site responsive optimisé pour parier en direct depuis votre smartphone ou tablette."
    }
  ];

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full py-16 px-4 max-w-7xl mx-auto mb-20">
      <div className="text-center mb-10">
        <h2 className="font-syne text-3xl font-bold text-white mb-2">
          FOIRE AUX <span className="text-cyber-magenta">QUESTIONS</span>
        </h2>
        <p className="font-space text-cyber-text/60 text-xs uppercase tracking-widest">
          Tout savoir sur les paris sportifs
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div 
            key={i} 
            className={`glass-panel border overflow-hidden rounded-xl transition-all duration-300 ${open === i ? "border-cyber-cyan/50 shadow-[0_0_15px_rgba(0,240,255,0.2)]" : "border-cyber-magenta/20"}`}
          >
            <button 
              className="w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none cursor-pointer"
              onClick={() => setOpen(open === i ? null : i)}
            >
              <span className="font-syne font-bold text-sm md:text-base text-white/90">{faq.q}</span>
              <svg 
                className={`w-5 h-5 text-cyber-cyan transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div 
              className={`px-6 transition-all duration-300 ease-in-out font-space text-sm text-cyber-text/70 ${open === i ? "max-h-40 pb-4 opacity-100" : "max-h-0 opacity-0"}`}
            >
              {faq.a}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
