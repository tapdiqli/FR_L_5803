import React from "react";

export const UserReviews = () => {
  const reviews = [
    {
      name: "Alex D.",
      handle: "@parieur_lyon",
      rating: 5,
      text: "Excellent site de paris ! Les cotes sur la Ligue 1 sont parmi les meilleures que j'ai trouvées. Les retraits sont rapides et le bonus de bienvenue m'a bien aidé pour débuter."
    },
    {
      name: "Sarah K.",
      handle: "@sport_fan75",
      rating: 5,
      text: "Je parie surtout sur le tennis et le football. L'interface est claire, les paris en direct fonctionnent parfaitement et le cash-out m'a sauvé plusieurs fois. Je recommande vivement."
    },
    {
      name: "Marcus T.",
      handle: "@cotes_expert",
      rating: 4.5,
      text: "Très bon opérateur agréé ANJ. Large choix de sports, combinés faciles à créer et service client réactif. Seul bémol : j'aimerais encore plus de marchés sur le rugby."
    }
  ];

  return (
    <section id="reviews" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-syne text-4xl md:text-5xl font-bold mb-6">
          Avis des <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--magenta)] to-[var(--cyan)]">Parieurs</span>
        </h2>
        <p className="font-space text-gray-400 max-w-2xl mx-auto text-lg">
          Découvrez ce que pensent les parieurs français de notre opérateur recommandé et de leur expérience de paris sportifs en ligne.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review, idx) => (
          <div key={idx} className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)] opacity-50 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-syne font-bold text-white text-lg">{review.name}</h4>
                <span className="font-space text-xs text-[var(--cyan)]">{review.handle}</span>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg 
                    key={i} 
                    className={`w-4 h-4 ${i < Math.floor(review.rating) ? 'text-[var(--magenta)] drop-shadow-[0_0_5px_var(--magenta-glow)]' : 'text-gray-600'}`} 
                    fill="currentColor" 
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            
            <p className="font-space text-gray-300 text-sm leading-relaxed italic">
              &ldquo;{review.text}&rdquo;
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
