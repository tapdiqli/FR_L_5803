import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Politique Cookies | Victoresse",
  description: "Informations sur l'utilisation des cookies sur le site Victoresse.",
};

const SECTIONS = [
  {
    heading: "1. Qu'est-ce qu'un cookie ?",
    paragraphs: [
      "Un cookie est un petit fichier texte déposé sur votre terminal (ordinateur, smartphone, tablette) lors de la visite d'un site web. Il permet au site de mémoriser certaines informations sur votre navigation.",
    ],
  },
  {
    heading: "2. Cookies utilisés sur Victoresse",
    paragraphs: [
      "Nous utilisons différentes catégories de cookies :",
    ],
    list: [
      "Cookies essentiels : nécessaires au fonctionnement du Site (session, sécurité)",
      "Cookies analytiques : mesure d'audience et statistiques de visite (pages vues, durée)",
      "Cookies publicitaires : suivi des campagnes et attribution des conversions (ex. Google Ads)",
      "Cookies de préférences : mémorisation de vos choix (langue, consentement cookies)",
    ],
  },
  {
    heading: "3. Durée de conservation",
    paragraphs: [
      "Les cookies de session sont supprimés à la fermeture de votre navigateur. Les cookies persistants peuvent être conservés jusqu'à 13 mois maximum, conformément aux recommandations de la CNIL.",
    ],
  },
  {
    heading: "4. Gestion de vos préférences",
    paragraphs: [
      "Lors de votre première visite, un bandeau vous informe de l'utilisation des cookies et vous permet d'accepter ou de refuser les cookies non essentiels.",
      "Vous pouvez également configurer votre navigateur pour bloquer ou supprimer les cookies à tout moment. Notez que le blocage de certains cookies peut affecter votre expérience sur le Site.",
    ],
  },
  {
    heading: "5. Cookies tiers",
    paragraphs: [
      "Des cookies peuvent être déposés par des services tiers (Google Analytics, Google Ads, réseaux sociaux). Ces tiers disposent de leurs propres politiques de confidentialité que nous vous invitons à consulter.",
    ],
  },
  {
    heading: "6. En savoir plus",
    paragraphs: [
      "Pour plus d'informations sur les cookies et vos droits, consultez le site de la CNIL : www.cnil.fr.",
    ],
  },
];

export default function CookiesPage() {
  return (
    <PageShell
      title="Politique"
      highlight="Cookies"
      description="Dernière mise à jour : juin 2026"
    >
      <LegalDocument sections={SECTIONS} />
    </PageShell>
  );
}
