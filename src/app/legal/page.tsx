import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Informations Légales | Victoresse",
  description:
    "Consultez les documents légaux de Victoresse : conditions générales, confidentialité, cookies et jeu responsable.",
};

const LEGAL_LINKS = [
  {
    href: "/terms",
    title: "Conditions Générales",
    description: "Les termes et conditions d'utilisation du site Victoresse.",
  },
  {
    href: "/privacy",
    title: "Politique de Confidentialité",
    description: "Comment nous collectons, utilisons et protégeons vos données personnelles.",
  },
  {
    href: "/cookies",
    title: "Politique Cookies",
    description: "Informations sur les cookies utilisés sur notre site et vos choix.",
  },
  {
    href: "/jeu-responsable",
    title: "Jeu Responsable",
    description: "Nos engagements et ressources pour un jeu responsable et sécurisé.",
  },
];

export default function LegalPage() {
  return (
    <PageShell
      title="Informations"
      highlight="Légales"
      description="Retrouvez l'ensemble de nos documents légaux et nos engagements en matière de jeu responsable."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
        {LEGAL_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="glass-panel rounded-2xl p-8 hover:-translate-y-1 transition-transform duration-300 group"
          >
            <h2 className="font-syne text-xl font-bold text-white mb-3 group-hover:text-[var(--cyan)] transition-colors">
              {link.title}
            </h2>
            <p className="font-space text-sm text-gray-400 leading-relaxed">
              {link.description}
            </p>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
