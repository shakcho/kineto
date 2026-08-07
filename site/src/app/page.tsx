import { HomeHero } from "@/components/site/home/home-hero";
import { ProofStrip } from "@/components/site/home/proof-strip";
import { BentoFeatures } from "@/components/site/home/bento-features";
import { ShowcaseSection } from "@/components/site/home/showcase-section";
import { HomeCta } from "@/components/site/home/home-cta";

export default function HomePage() {
  return (
    <div className="home">
      <HomeHero />
      <ProofStrip />
      <BentoFeatures />
      <ShowcaseSection />
      <HomeCta />
    </div>
  );
}
