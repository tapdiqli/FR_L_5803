import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Conditions Générales | Victoresse",
  description: "Conditions générales d'utilisation du site Victoresse.",
};

const SECTIONS = [
  {
    heading: "1. Objet",
    paragraphs: [
      "Les présentes conditions générales régissent l'utilisation du site Victoresse (ci-après « le Site »). En accédant au Site, vous acceptez sans réserve les présentes conditions.",
      "Victoresse est un site d'information et de comparaison dédié aux paris sportifs en France. Nous ne sommes pas un opérateur de jeux et ne proposons pas directement de services de paris.",
    ],
  },
  {
    heading: "2. Accès au Site",
    paragraphs: [
      "Le Site est réservé aux personnes majeures (18 ans et plus) conformément à la réglementation française en vigueur.",
      "Nous nous réservons le droit de modifier, suspendre ou interrompre l'accès au Site à tout moment, sans préavis.",
    ],
  },
  {
    heading: "3. Nature des informations",
    paragraphs: [
      "Les informations publiées sur le Site (comparatifs, notes, bonus, avis) sont fournies à titre indicatif. Bien que nous nous efforcions de maintenir des contenus exacts et à jour, nous ne garantissons pas l'exactitude, l'exhaustivité ou l'actualité des informations.",
      "Les offres des opérateurs partenaires peuvent évoluer. Consultez toujours les conditions applicables sur le site de l'opérateur avant de vous inscrire ou de profiter d'une promotion.",
    ],
  },
  {
    heading: "4. Liens affiliés",
    paragraphs: [
      "Victoresse peut percevoir une rémunération lorsque vous cliquez sur certains liens et vous inscrivez auprès d'un opérateur partenaire. Cette rémunération n'influence pas notre méthodologie d'évaluation, mais nous vous invitons à considérer ce lien commercial dans votre analyse.",
    ],
  },
  {
    heading: "5. Propriété intellectuelle",
    paragraphs: [
      "L'ensemble des contenus du Site (textes, graphismes, logos, structure) est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation ou exploitation non autorisée est interdite.",
    ],
  },
  {
    heading: "6. Limitation de responsabilité",
    paragraphs: [
      "Victoresse décline toute responsabilité en cas de pertes financières liées aux paris sportifs effectués via les opérateurs référencés sur le Site.",
      "L'utilisateur est seul responsable de ses décisions de pari et de la gestion de son budget. Nous encourageons une pratique responsable du jeu.",
    ],
  },
  {
    heading: "7. Droit applicable",
    paragraphs: [
      "Les présentes conditions sont soumises au droit français. En cas de litige, les tribunaux français seront seuls compétents.",
    ],
  },
];

export default function TermsPage() {
  return (
    <PageShell
      title="Conditions"
      highlight="Générales"
      description="Dernière mise à jour : juin 2026"
    >
      <LegalDocument sections={SECTIONS} />
    </PageShell>
  );
}
