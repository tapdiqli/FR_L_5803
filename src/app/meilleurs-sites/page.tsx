import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { CyberPanel, BRAND_CARDS } from "@/components/CyberPanel";
import { getGclid } from "@/lib/getGclid";

export const metadata: Metadata = {
  title: "Meilleurs Sites de Paris Sportifs | Victoresse",
  description:
    "Comparez les meilleurs sites de paris sportifs agréés ANJ en France. Notes, bonus et avis des parieurs.",
};

export default async function MeilleursSitesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const gclid = await getGclid(searchParams);

  return (
    <PageShell
      title="Meilleurs Sites de"
      highlight="Paris Sportifs"
      description="Comparez nos opérateurs agréés ANJ classés par note, bonus et avis des parieurs français."
    >
      <div className="flex flex-col gap-0 max-w-7xl mx-auto">
        {BRAND_CARDS.map((brand) => (
          <CyberPanel key={brand.rank} brand={brand} gclid={gclid} />
        ))}
      </div>
    </PageShell>
  );
}
