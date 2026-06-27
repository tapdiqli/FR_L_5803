import { FutureShowcase } from "@/components/FutureShowcase";
import { CyberPanel, BRAND_CARDS } from "@/components/CyberPanel";
import { CyberAdvantages } from "@/components/CyberAdvantages";
import { NeonFaq } from "@/components/NeonFaq";
import { HowItWorks } from "@/components/HowItWorks";
import { UserReviews } from "@/components/UserReviews";
import { ResponsibleGambling } from "@/components/ResponsibleGambling";
import { BettingGuides } from "@/components/BettingGuides";
import { Footer } from "@/components/Footer";

export default async function Home({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const params = await searchParams;
  const gclid = typeof params?.gclid === 'string' ? params.gclid : undefined;

  return (
    <main className="relative w-full">
      <FutureShowcase gclid={gclid} />
      
      <section id="showcase" className="py-10 px-4 max-w-7xl mx-auto">
        
        <div className="flex flex-col gap-0 max-w-7xl mx-auto">
          {BRAND_CARDS.map((brand) => (
            <CyberPanel key={brand.rank} brand={brand} gclid={gclid} />
          ))}
        </div>
      </section>

      <BettingGuides />

      <HowItWorks />
      <CyberAdvantages />
      <UserReviews />
      <NeonFaq />
      <ResponsibleGambling />
      
      <Footer />
    </main>
  );
}
