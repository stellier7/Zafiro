import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Collections } from "@/components/Collections";
import { ProductCatalog } from "@/components/ProductCatalog";
import { Showroom } from "@/components/Showroom";
import { FinalCTA } from "@/components/FinalCTA";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Collections />
      <ProductCatalog />
      <Showroom />
      <FinalCTA />
    </main>
  );
}
