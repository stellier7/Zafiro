"use client";

import { Button } from "./Button";

// PENDING: Real project images
const inspirationImages = [
  { id: 1, title: "Baño principal contemporáneo", category: "Baños" },
  { id: 2, title: "Cocina minimalista", category: "Cocinas" },
  { id: 3, title: "Sala de estar elegante", category: "Espacios" },
  { id: 4, title: "Terraza exterior", category: "Exterior" },
  { id: 5, title: "Hotel boutique lobby", category: "Comercial" },
  { id: 6, title: "Baño spa residencial", category: "Baños" },
];

export function InspirationGallery() {
  return (
    <section id="inspiration" className="py-20 md:py-32 bg-charcoal-deep">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16 md:mb-20">
          <h2 className="font-display text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.15] font-medium text-white mb-4">
            Encuentra inspiración
          </h2>
          <p className="text-lg md:text-xl text-stone max-w-2xl mx-auto">
            Espacios reales donde los materiales cobran vida.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {inspirationImages.map((image) => (
            <div 
              key={image.id}
              className="group relative aspect-[4/5] overflow-hidden cursor-pointer"
            >
              {/* PENDING: Real project images */}
              <div className="w-full h-full bg-stone/10 transition-transform duration-500 group-hover:scale-105" />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-xs uppercase tracking-wider text-sapphire mb-2 font-medium">
                    {image.category}
                  </div>
                  <h3 className="font-display text-xl text-white">
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button href="/inspiracion" variant="outline">
            Ver galería completa
          </Button>
        </div>
      </div>
    </section>
  );
}
