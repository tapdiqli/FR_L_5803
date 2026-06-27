import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { NeonFaq } from "@/components/NeonFaq";

export const metadata: Metadata = {
  title: "FAQ | Victoresse",
  description:
    "Questions fréquentes sur les paris sportifs en ligne en France : légalité, bonus, retraits et plus.",
};

export default function FaqPage() {
  return (
    <PageShell hideTitle>
      <NeonFaq />
    </PageShell>
  );
}
