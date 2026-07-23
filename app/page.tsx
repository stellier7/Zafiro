import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { Showroom } from "@/components/Showroom";
import { FinalCTA } from "@/components/FinalCTA";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <ProductGrid />
      <Showroom />
      <FinalCTA />
    </main>
  );
}
