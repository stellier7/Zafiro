"use client";

import { getNewProducts } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Button } from "./Button";

export function NewArrivals() {
  const newProducts = getNewProducts();

  if (newProducts.length === 0) return null;

  return (
    <section id="new-arrivals" className="py-20 md:py-32 bg-graphite">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-display text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.15] font-medium text-white mb-4">
            Novedades
          </h2>
          <p className="text-lg md:text-xl text-stone max-w-2xl mx-auto">
            Las últimas incorporaciones a nuestras colecciones.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {newProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Button href="/novedades" variant="outline">
            Ver todas las novedades
          </Button>
        </div>
      </div>
    </section>
  );
}
