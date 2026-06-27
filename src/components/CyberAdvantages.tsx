import React from "react";

export const CyberAdvantages = () => {
  const advantages = [
    {
      title: "Cotes compétitives",
      description: "Comparez les meilleures cotes du marché français pour maximiser vos gains sur chaque pari, du football au tennis en passant par le basket."
    },
    {
      title: "Paris en direct",
      description: "Pariez en temps réel pendant les matchs avec des cotes mises à jour à la seconde. Cash-out disponible pour sécuriser vos gains ou limiter vos pertes."
    },
    {
      title: "Sites agréés ANJ",
      description: "Nous ne recommandons que des opérateurs licenciés par l'Autorité Nationale des Jeux, garantissant sécurité, équité et protection des joueurs."
    }
  ];

  return (
    <section id="features" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-4">
          Pourquoi <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--magenta)] to-[var(--cyan)]">Nous Choisir</span>
        </h2>
        <p className="font-space text-gray-400 max-w-2xl mx-auto">
          Victoresse analyse et compare les meilleurs sites de paris sportifs en France pour vous offrir une expérience de pari optimale et sécurisée.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {advantages.map((adv, idx) => (
          <div key={idx} className="glass-panel p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
            <div className="w-12 h-12 rounded-full bg-[var(--magenta)]/20 flex items-center justify-center mb-6 border border-[var(--magenta)]/50">
              <span className="text-[var(--magenta)] font-syne font-bold">{idx + 1}</span>
            </div>
            <h3 className="font-syne text-xl font-bold text-white mb-3">{adv.title}</h3>
            <p className="font-space text-sm text-gray-300 leading-relaxed">
              {adv.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
