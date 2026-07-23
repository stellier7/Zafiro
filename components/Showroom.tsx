"use client";

import { siteConfig } from "@/config/site";
import { getMapUrl } from "@/lib/utils";
import { WhatsAppButton } from "./WhatsAppButton";

export function Showroom() {
  const { showroom } = siteConfig;

  return (
    <section id="showroom" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-[32px] leading-[1.2] md:text-[48px] md:leading-[1.15] font-medium text-charcoal-deep mb-4">
            Vive los materiales en persona
          </h2>
          <p className="text-lg md:text-xl text-graphite max-w-2xl mx-auto">
            Visita nuestro showroom y descubre la textura, acabado y calidad que hacen la diferencia.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Showroom Images */}
          <div className="grid grid-cols-2 gap-4">
            {/* PENDING: Real showroom images */}
            <div className="aspect-[3/4] bg-stone/20" />
            <div className="aspect-[3/4] bg-stone/20 mt-8" />
          </div>

          {/* Showroom Info */}
          <div className="space-y-8">
            <div>
              <h3 className="font-display text-2xl text-charcoal-deep mb-4">
                {showroom.name}
              </h3>
              <div className="space-y-4 text-graphite">
                <div>
                  <div className="text-sm uppercase tracking-wider text-sapphire mb-1 font-medium">
                    Dirección
                  </div>
                  <p className="text-lg">
                    {/* PENDING: Real address */}
                    {showroom.address}
                  </p>
                </div>

                <div>
                  <div className="text-sm uppercase tracking-wider text-sapphire mb-1 font-medium">
                    Horario
                  </div>
                  <div className="text-lg space-y-1">
                    <p>{showroom.hours.weekdays}</p>
                    <p>{showroom.hours.saturday}</p>
                    <p>{showroom.hours.sunday}</p>
                  </div>
                </div>

                <div>
                  <div className="text-sm uppercase tracking-wider text-sapphire mb-1 font-medium">
                    Contacto
                  </div>
                  <div className="text-lg space-y-1">
                    <p>{showroom.phone}</p>
                    <p>{showroom.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-4">
              <WhatsAppButton 
                message="Hola, me gustaría agendar una visita al showroom de Zafiro"
                variant="primary"
                className="w-full"
              >
                Agendar visita por WhatsApp
              </WhatsAppButton>
              
              <a
                href={getMapUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-8 py-4 border-2 border-graphite text-graphite hover:bg-graphite hover:text-white transition-all duration-300"
              >
                Ver en Google Maps
              </a>
            </div>
          </div>
        </div>

        {/* Map Embed */}
        <div className="mt-16">
          <div className="aspect-[16/9] md:aspect-[21/9] bg-stone/20 flex items-center justify-center">
            {/* PENDING: Real Google Maps embed */}
            <p className="text-graphite text-sm">
              Google Maps embed placeholder (coordinates: {showroom.coordinates.lat}, {showroom.coordinates.lng})
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
