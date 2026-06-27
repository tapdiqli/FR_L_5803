export default function IntelSection() {
  const advantages = [
    {
      title: "Cotes en temps réel",
      desc: "Accédez aux cotes les plus compétitives du marché français, mises à jour en direct pour le football, le tennis et tous vos sports favoris.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      )
    },
    {
      title: "Sécurité garantie",
      desc: "Opérateurs licenciés ANJ avec chiffrement bancaire, vérification d'identité et protection des fonds des joueurs conformément à la loi française.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
      )
    },
    {
      title: "Interface intuitive",
      desc: "Pariez en quelques clics grâce à une interface claire et responsive, disponible sur ordinateur, tablette et smartphone.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
      )
    }
  ];

  return (
    <section id="features" className="w-full py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="font-syne text-3xl md:text-4xl font-bold text-white mb-4">
          NOS <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-magenta">AVANTAGES</span>
        </h2>
        <p className="font-space text-cyber-text/70 max-w-lg mx-auto text-sm">
          Tout ce dont vous avez besoin pour parier en toute confiance sur les meilleurs sites de paris sportifs en France.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {advantages.map((adv, i) => (
          <div key={i} className="glass-panel p-6 rounded-xl border border-cyber-magenta/20 hover:border-cyber-cyan/50 transition-colors group">
            <div className="w-12 h-12 rounded-lg bg-cyber-purple flex items-center justify-center text-cyber-cyan mb-4 group-hover:text-glow-cyan transition-all">
              {adv.icon}
            </div>
            <h3 className="font-syne text-lg font-bold text-white mb-2">{adv.title}</h3>
            <p className="font-space text-xs text-cyber-text/70 leading-relaxed">
              {adv.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
