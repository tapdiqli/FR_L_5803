import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ResponsibleGambling } from "@/components/ResponsibleGambling";

export const metadata: Metadata = {
  title: "Jeu Responsable | Victoresse",
  description:
    "Jouez de manière responsable. Ressources et conseils pour les parieurs en France.",
};

export default function JeuResponsablePage() {
  return (
    <PageShell hideTitle>
      <ResponsibleGambling />
    </PageShell>
  );
}
