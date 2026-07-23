"use client";

import { WhatsAppButton } from "./WhatsAppButton";
import { Button } from "./Button";

export function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-charcoal-deep">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
        <h2 className="font-display text-[36px] leading-[1.1] md:text-[56px] md:leading-[1.05] font-medium text-white mb-8">
          Tu próximo espacio
          <br />
          comienza aquí
        </h2>
        
        <p className="text-lg md:text-xl text-stone max-w-2xl mx-auto mb-12">
          Conversemos sobre tu proyecto. Estamos listos para acompañarte desde la primera idea hasta el último detalle.
        </p>

        {/* Three equal CTAs */}
        <div className="grid md:grid-cols-3 gap-4">
          <WhatsAppButton 
            variant="primary"
            className="w-full"
          >
            Escribir por WhatsApp
          </WhatsAppButton>
          
          <Button 
            href="#showroom"
            variant="outline"
            className="w-full"
          >
            Visitar showroom
          </Button>
          
          <Button 
            href="/catalogo"
            variant="outline"
            className="w-full"
          >
            Solicitar catálogo
          </Button>
        </div>

        {/* Footer info */}
        <div className="mt-16 pt-16 border-t border-stone/20">
          <p className="text-stone text-sm">
            © 2026 Zafiro. Acabados arquitectónicos de lujo en Honduras.
          </p>
        </div>
      </div>
    </section>
  );
}
