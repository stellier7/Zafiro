"use client";

import { collections } from "@/data/collections";
import { MaterialCard } from "./MaterialCard";

export function Collections() {
  return (
    <section id="collections" className="py-20 md:py-32 bg-graphite">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-display text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.15] font-medium text-white mb-4">
            Colecciones
          </h2>
          <p className="text-lg md:text-xl text-stone max-w-2xl mx-auto">
            Cada colección cuenta una historia distinta. Encuentra la que resuena con tu visión.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {collections.map((collection) => (
            <MaterialCard
              key={collection.id}
              title={collection.name}
              description={collection.description}
              image={collection.image}
              href={`/colecciones/${collection.slug}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
