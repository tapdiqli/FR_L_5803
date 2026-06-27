import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { LegalDocument } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | Victoresse",
  description: "Politique de confidentialité et protection des données personnelles sur Victoresse.",
};

const SECTIONS = [
  {
    heading: "1. Responsable du traitement",
    paragraphs: [
      "Victoresse s'engage à protéger la vie privée des utilisateurs de son site. La présente politique décrit les données que nous collectons et la manière dont nous les utilisons, conformément au Règlement Général sur la Protection des Données (RGPD).",
    ],
  },
  {
    heading: "2. Données collectées",
    paragraphs: [
      "Nous pouvons collecter les types de données suivants :",
    ],
    list: [
      "Données de navigation (adresse IP, type de navigateur, pages visitées, durée de visite)",
      "Données techniques (appareil, système d'exploitation, résolution d'écran)",
      "Données transmises volontairement via nos formulaires de contact, le cas échéant",
      "Identifiants publicitaires (ex. gclid) transmis via les paramètres d'URL",
    ],
  },
  {
    heading: "3. Finalités du traitement",
    paragraphs: [
      "Vos données sont utilisées pour :",
    ],
    list: [
      "Assurer le fonctionnement et la sécurité du Site",
      "Analyser l'audience et améliorer nos contenus",
      "Mesurer l'efficacité de nos campagnes marketing",
      "Respecter nos obligations légales",
    ],
  },
  {
    heading: "4. Base légale",
    paragraphs: [
      "Le traitement de vos données repose sur votre consentement (cookies non essentiels), notre intérêt légitime (analyse d'audience, sécurité) ou nos obligations légales.",
    ],
  },
  {
    heading: "5. Partage des données",
    paragraphs: [
      "Nous ne vendons pas vos données personnelles. Elles peuvent être partagées avec des prestataires techniques (hébergement, analytics) et des partenaires publicitaires, dans le strict cadre des finalités décrites.",
    ],
  },
  {
    heading: "6. Durée de conservation",
    paragraphs: [
      "Les données sont conservées pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées, conformément aux obligations légales applicables.",
    ],
  },
  {
    heading: "7. Vos droits",
    paragraphs: [
      "Conformément au RGPD, vous disposez des droits suivants :",
    ],
    list: [
      "Droit d'accès, de rectification et de suppression de vos données",
      "Droit à la limitation et à l'opposition du traitement",
      "Droit à la portabilité de vos données",
      "Droit de retirer votre consentement à tout moment",
      "Droit d'introduire une réclamation auprès de la CNIL (www.cnil.fr)",
    ],
  },
  {
    heading: "8. Contact",
    paragraphs: [
      "Pour exercer vos droits ou pour toute question relative à cette politique, contactez-nous via les coordonnées indiquées sur le Site.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <PageShell
      title="Politique de"
      highlight="Confidentialité"
      description="Dernière mise à jour : juin 2026"
    >
      <LegalDocument sections={SECTIONS} />
    </PageShell>
  );
}
