import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Collections } from "@/components/Collections";
import { ProductCatalog } from "@/components/ProductCatalog";
import { InspirationGallery } from "@/components/InspirationGallery";
import { NewArrivals } from "@/components/NewArrivals";
import { B2BSection } from "@/components/B2BSection";
import { Showroom } from "@/components/Showroom";
import { FinalCTA } from "@/components/FinalCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Collections />
      <ProductCatalog />
      <InspirationGallery />
      <NewArrivals />
      <B2BSection />
      <Showroom />
      <FinalCTA />
    </main>
  );
}
