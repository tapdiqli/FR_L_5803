import React from "react";

interface GuideSection {
  title: string;
  highlight?: string;
  paragraphs: string[];
  list?: string[];
}

const SECTIONS: GuideSection[] = [
  {
    title: "Le saviez-vous ?",
    paragraphs: [
      "Chaque mois, nous analysons la fréquentation des principaux sites de paris sportifs afin de vous proposer des statistiques actualisées et des informations fiables. Cette approche nous permet de comparer les plateformes avec davantage de précision et de vous offrir un aperçu objectif du marché.",
    ],
  },
  {
    title: "Coupe du Monde de la FIFA 2026 :",
    highlight: "un tournoi historique",
    paragraphs: [
      "L'édition 2026 de la Coupe du Monde de la FIFA marquera un tournant dans l'histoire de la compétition. Organisée conjointement par le Canada, les États-Unis et le Mexique, elle réunira pour la première fois 48 équipes nationales, offrant un calendrier plus riche et un spectacle encore plus intense.",
      "Du premier match jusqu'à la grande finale, les supporters assisteront à des confrontations entre les meilleures nations du football, des favoris attendus et des équipes capables de créer la surprise. Grâce à ce nouveau format, le tournoi promet davantage de rencontres à fort enjeu et une compétition plus équilibrée.",
      "Pour les amateurs de paris sportifs, cette Coupe du Monde représentera une excellente occasion d'explorer de nombreux marchés : résultats des matchs, vainqueur de la compétition, meilleur buteur, nombre total de buts et bien d'autres. Avec un plus grand nombre de matchs, les opportunités d'analyser les performances des équipes et de comparer les cotes seront également plus nombreuses.",
    ],
  },
  {
    title: "Pourquoi miser sur la Ligue 1",
    highlight: "et la Ligue des Champions ?",
    paragraphs: [
      "La saison 2025-2026 s'annonce particulièrement passionnante pour les passionnés de football. Entre la Ligue 1 et la Ligue des Champions, les plus grands clubs européens se disputeront les titres les plus prestigieux.",
      "Durant l'intersaison, les transferts, les changements d'effectif et les matchs de préparation permettent déjà d'évaluer la forme des équipes. C'est une période idéale pour commencer à préparer ses stratégies de paris.",
      "La Ligue 1 conservera son format à 18 équipes, tandis que la Ligue des Champions poursuivra son nouveau système à 36 clubs avec une phase de championnat unique avant les phases éliminatoires. Ces évolutions rendent chaque rencontre encore plus importante et offrent davantage d'occasions de parier tout au long de la saison.",
    ],
  },
  {
    title: "Comment choisir le site de paris sportifs",
    highlight: "qui vous correspond ?",
    paragraphs: [
      "Il n'existe pas un bookmaker parfait pour tous les joueurs. Chaque plateforme possède ses propres avantages, et le meilleur choix dépend avant tout de vos attentes.",
      "Certains parieurs privilégient une interface intuitive, tandis que d'autres recherchent des cotes compétitives, une application mobile performante, des offres de bienvenue attractives ou encore un excellent service client. Pour les amateurs de paris en direct, la qualité du streaming peut également faire la différence.",
      "Notre comparatif analyse l'ensemble de ces critères afin de vous aider à comparer les bookmakers de manière transparente. Chaque opérateur est évalué selon une méthodologie identique pour vous permettre de choisir en toute confiance celui qui répond le mieux à vos besoins.",
    ],
  },
  {
    title: "Ouvrir un compte sur un site de paris sportifs",
    paragraphs: [
      "Créer un compte est généralement simple et rapide :",
    ],
    list: [
      "Accédez au bookmaker de votre choix.",
      "Complétez le formulaire d'inscription avec vos informations personnelles.",
      "Effectuez un premier dépôt grâce au moyen de paiement disponible (carte bancaire, virement, portefeuille électronique ou autre solution proposée).",
      "Définissez vos limites de dépôt ou de mise afin de mieux gérer votre budget.",
      "Configurez votre méthode de retrait pour recevoir facilement vos éventuels gains.",
    ],
  },
  {
    title: "Comment placer un pari sportif ?",
    paragraphs: [
      "Avant toute chose, choisissez le sport sur lequel vous souhaitez miser. Le football reste la discipline la plus populaire, mais d'autres sports comme le tennis, le basketball ou le rugby proposent également de nombreuses possibilités selon vos connaissances.",
      "Une fois la rencontre sélectionnée, plusieurs types de paris sont disponibles. Les plus populaires incluent :",
    ],
    list: [
      "Pari simple (1N2)",
      "Pari combiné",
      "Pari système",
      "Plus ou moins de buts (Under/Over)",
      "Score exact",
      "Résultat à la mi-temps / fin du match",
      "Double chance",
    ],
  },
];

function GuideBlock({ section }: { section: GuideSection }) {
  return (
    <article className="glass-panel rounded-2xl p-8 md:p-10">
      <h2 className="font-syne text-2xl md:text-3xl font-bold text-white mb-6 leading-snug">
        {section.title}
        {section.highlight && (
          <>
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--cyan)] to-[var(--magenta)]">
              {section.highlight}
            </span>
          </>
        )}
      </h2>

      <div className="space-y-4 font-space text-gray-300 text-sm md:text-base leading-relaxed">
        {section.paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}

        {section.list && (
          <ul className="space-y-2.5 pt-1">
            {section.list.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--cyan)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {section.title === "Comment placer un pari sportif ?" && (
          <p>
            Les bookmakers proposent aujourd&apos;hui une très large gamme de marchés pour répondre à tous les profils de parieurs. En prenant le temps d&apos;étudier les statistiques et de comparer les cotes, vous pourrez effectuer des choix plus réfléchis tout au long de la saison.
          </p>
        )}
      </div>
    </article>
  );
}

export const BettingGuides = () => {
  return (
    <section id="guides" className="py-16 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="space-y-6">
        {SECTIONS.map((section) => (
          <GuideBlock key={section.title} section={section} />
        ))}
      </div>
    </section>
  );
};
