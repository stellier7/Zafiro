"use client";

import { getFeaturedProducts } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Button } from "./Button";

export function ProductCatalog() {
  const featured = getFeaturedProducts();

  return (
    <section id="catalog" className="py-20 md:py-32 bg-graphite">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-display text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.15] font-medium text-white mb-4">
            Catálogo de productos
          </h2>
          <p className="text-lg md:text-xl text-stone max-w-2xl mx-auto">
            Materiales seleccionados por su excepcionalidad técnica y estética.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center">
          <Button href="/catalogo" variant="outline">
            Ver catálogo completo
          </Button>
        </div>
      </div>
    </section>
  );
}
