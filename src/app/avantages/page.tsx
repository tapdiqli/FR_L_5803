import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CyberAdvantages } from "@/components/CyberAdvantages";

export const metadata: Metadata = {
  title: "Nos Avantages | Victoresse",
  description:
    "Découvrez pourquoi choisir Victoresse pour comparer les sites de paris sportifs en France.",
};

export default function AvantagesPage() {
  return (
    <PageShell hideTitle>
      <CyberAdvantages />
    </PageShell>
  );
}
