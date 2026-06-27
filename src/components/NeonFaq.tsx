"use client";

import React, { useState } from "react";

export const NeonFaq = () => {
  const faqs = [
    {
      question: "Les paris sportifs en ligne sont-ils légaux en France ?",
      answer: "Oui, les paris sportifs en ligne sont légaux en France depuis 2010. Seuls les opérateurs agréés par l'Autorité Nationale des Jeux (ANJ) sont autorisés à proposer des paris aux résidents français."
    },
    {
      question: "Comment fonctionne le bonus de bienvenue ?",
      answer: "Le bonus de bienvenue récompense votre premier dépôt sur le site de paris. Les conditions varient selon l'opérateur : mise minimale, cote minimum, délai d'utilisation. Lisez toujours les termes avant de profiter de l'offre."
    },
    {
      question: "Quels sports puis-je parier en France ?",
      answer: "Les sites agréés ANJ couvrent un large éventail : football (Ligue 1, Champions League), tennis (Roland-Garros), basket, rugby, Formule 1, cyclisme, MMA et bien d'autres disciplines nationales et internationales."
    },
    {
      question: "Comment retirer mes gains ?",
      answer: "Après vérification de votre identité, vous pouvez retirer vos gains via virement bancaire, carte bancaire ou portefeuille électronique. Les délais varient de 24 h à 5 jours ouvrés selon la méthode choisie."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 px-6 max-w-7xl mx-auto mb-24">
      <div className="text-center mb-16">
        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-4">
          Questions <span className="text-[var(--cyan)] text-glow-cyan">Fréquentes</span>
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx} 
            className={`glass-panel rounded-xl overflow-hidden transition-all duration-300 ${openIndex === idx ? 'border-[var(--cyan)] shadow-[0_0_15px_var(--cyan-glow)]' : 'border-transparent'}`}
          >
            <button 
              className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <span className="font-syne font-bold text-lg text-white">{faq.question}</span>
              <span className={`text-[var(--cyan)] transition-transform duration-300 ${openIndex === idx ? 'rotate-180' : ''}`}>
                ▼
              </span>
            </button>
            
            <div 
              className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="font-space text-gray-300 text-sm leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
