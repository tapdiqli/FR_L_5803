import React from "react";

export const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      title: "Créez votre compte",
      description: "Inscrivez-vous en quelques minutes sur le site de paris recommandé. Remplissez le formulaire, vérifiez votre identité et activez votre compte joueur en toute sécurité."
    },
    {
      step: "02",
      title: "Choisissez votre sport",
      description: "Parcourez des milliers de marchés : football, tennis, basket, rugby, Formule 1 et bien d'autres. Filtrez par compétition, cotes ou paris en direct selon vos préférences."
    },
    {
      step: "03",
      title: "Activez votre bonus",
      description: "Effectuez votre premier dépôt et débloquez le bonus de bienvenue exclusif. Paris gratuits, remboursement ou bonus de dépôt : profitez de l'offre la plus avantageuse disponible."
    },
    {
      step: "04",
      title: "Pariez et encaissez",
      description: "Placez vos paris simples, combinés ou en live. Suivez les matchs en temps réel, utilisez le cash-out si besoin et retirez vos gains rapidement sur votre compte bancaire."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--cyan)]/20 to-transparent -z-10 hidden md:block"></div>
      
      <div className="text-center mb-20">
        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-6">
          Comment <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]">Parier</span>
        </h2>
        <p className="font-space text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
          Suivez ces quatre étapes simples pour commencer à parier sur le sport en ligne en France. Un processus rapide, sécurisé et conforme à la réglementation ANJ.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((item, idx) => (
          <div key={idx} className="relative flex flex-col items-center text-center group">
            <div className="w-20 h-20 rounded-full glass-panel-cyan flex items-center justify-center mb-6 border-2 border-[var(--cyan)]/30 group-hover:border-[var(--cyan)] group-hover:shadow-[0_0_25px_var(--cyan-glow)] transition-all duration-500 z-10 bg-[#0d0614]">
              <span className="font-syne text-2xl font-black text-white">{item.step}</span>
            </div>
            <h3 className="font-syne text-xl font-bold text-white mb-4">{item.title}</h3>
            <p className="font-space text-sm text-gray-300 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
