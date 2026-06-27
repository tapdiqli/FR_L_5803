import React from "react";

export const ResponsibleGambling = () => {
  return (
    <section id="responsible-gambling" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="glass-panel rounded-3xl p-10 md:p-16 border border-red-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full mix-blend-screen filter blur-[80px] -z-10"></div>
        
        <div className="flex flex-col md:flex-row gap-10 items-center">
          <div className="w-24 h-24 shrink-0 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/30">
            <span className="font-syne text-4xl font-black text-red-400">18+</span>
          </div>
          
          <div>
            <h2 className="font-syne text-3xl font-bold text-white mb-4">
              Jeu Responsable
            </h2>
            <div className="space-y-4 font-space text-gray-300 text-sm leading-relaxed">
              <p>
                Victoresse s&apos;engage à promouvoir un jeu responsable. Les paris sportifs en ligne sont strictement réservés aux personnes majeures de 18 ans et plus, conformément à la réglementation française.
              </p>
              <p>
                Les paris doivent rester un divertissement. Fixez-vous des limites de dépôt et de temps, ne pariez jamais de l&apos;argent que vous ne pouvez pas vous permettre de perdre, et ne cherchez pas à récupérer vos pertes.
              </p>
              <p>
                Si vous pensez que vos habitudes de jeu posent problème, contactez immédiatement un service d&apos;aide. Des professionnels sont disponibles gratuitement et en toute confidentialité.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <a href="https://www.joueurs-info-service.fr" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 underline decoration-red-500/30 underline-offset-4 transition-colors">
                  Joueurs Info Service
                </a>
                <a href="https://www.sos-joueurs.org" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 underline decoration-red-500/30 underline-offset-4 transition-colors">
                  SOS Joueurs
                </a>
                <a href="https://www.anj.fr" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 underline decoration-red-500/30 underline-offset-4 transition-colors">
                  ANJ — Autorité Nationale des Jeux
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
