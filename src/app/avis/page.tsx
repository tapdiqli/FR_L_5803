import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { UserReviews } from "@/components/UserReviews";

export const metadata: Metadata = {
  title: "Avis des Parieurs | Victoresse",
  description:
    "Lisez les avis des parieurs français sur nos opérateurs de paris sportifs recommandés.",
};

export default function AvisPage() {
  return (
    <PageShell hideTitle>
      <UserReviews />
    </PageShell>
  );
}
