"use client";

import { Button } from "./Button";

export function Hero() {
  return (
    <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center overflow-hidden bg-charcoal-deep">
      {/* Background Image - PLACEHOLDER */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-gradient-to-b from-charcoal-deep/60 via-charcoal-deep/40 to-charcoal-deep/80" />
        {/* PENDING: Real luxury interior image */}
        <div className="absolute inset-0 bg-charcoal-deep opacity-40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 text-center">
        <h1 className="font-display text-[40px] leading-[1.1] md:text-[72px] md:leading-[1.05] font-medium tracking-tight text-white mb-6 md:mb-8">
          Espacios que cuentan
          <br />
          historias
        </h1>
        
        <p className="text-lg md:text-xl text-stone max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed">
          Transforma cada rincón en una obra maestra con acabados arquitectónicos que combinan diseño excepcional y calidad duradera.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            href="#collections"
            variant="primary"
            className="w-full sm:w-auto"
          >
            Explorar colecciones
          </Button>
          
          <Button 
            href="#showroom"
            variant="outline"
            className="w-full sm:w-auto"
          >
            Visitar showroom
          </Button>
        </div>
      </div>
    </section>
  );
}
