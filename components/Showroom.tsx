"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/config/site";

export function Showroom() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { showroom } = siteConfig;

  return (
    <section 
      ref={ref}
      id="showroom"
      className="py-32 md:py-48 bg-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(circle_at_30%_50%,#000_1px,transparent_1px)] bg-[length:40px_40px]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 md:mb-32 space-y-8"
        >
          <span className="inline-block text-xs font-medium text-slate-light uppercase tracking-[0.2em] px-5 py-2.5 bg-off-white/80 rounded-full">
            Showroom
          </span>
          
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold tracking-[-0.02em] text-charcoal leading-[1] max-w-3xl mx-auto">
            Vive los materiales
          </h2>
        </motion.div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start mb-20">
          {/* Imagery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            {/* Main image */}
            <div className="relative aspect-[4/3] rounded-[36px] overflow-hidden bg-gradient-to-br from-stone-light/20 via-white to-off-white shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 bg-charcoal/5 rounded-[20px]" />
              </div>
            </div>

            {/* Secondary images */}
            <div className="grid grid-cols-2 gap-4">
              {[1, 2].map((i) => (
                <div key={i} className="aspect-[4/3] rounded-[24px] overflow-hidden bg-gradient-to-br from-off-white to-stone-light/30 shadow-md">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-charcoal/5 rounded-[16px]" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            {/* Location card */}
            <div className="bg-off-white/80 rounded-[28px] p-8 space-y-6">
              <div className="space-y-3">
                <div className="text-xs uppercase tracking-[0.15em] text-slate-light font-medium">
                  Ubicación
                </div>
                <h3 className="font-display text-2xl font-medium text-charcoal tracking-tight">
                  {showroom.name}
                </h3>
                <p className="text-slate-light leading-relaxed">
                  {showroom.address}
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-stone-light/30 text-slate text-sm">
                <p>{showroom.hours.weekdays}</p>
                <p>{showroom.hours.saturday}</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3">
              <a
                href={`https://wa.me/${siteConfig.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent('Agendar visita showroom')}`}
                className="flex items-center justify-center gap-2.5 w-full px-8 py-5 bg-charcoal text-white text-[15px] font-medium tracking-[-0.01em] shadow-lg hover:shadow-xl hover:bg-slate-dark transition-all duration-300 rounded-full"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Agendar visita
              </a>
              
              <a
                href={`https://www.google.com/maps?q=${showroom.coordinates.lat},${showroom.coordinates.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full px-8 py-5 bg-white text-charcoal text-[15px] font-medium tracking-[-0.01em] border border-stone-light hover:border-charcoal/30 hover:bg-off-white transition-all duration-300 rounded-full"
              >
                Google Maps
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative aspect-[21/9] rounded-[36px] overflow-hidden bg-gradient-to-br from-stone-light/20 via-white to-off-white shadow-xl">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 mx-auto bg-charcoal/5 rounded-[16px] flex items-center justify-center">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <p className="text-sm text-slate-light font-medium">Mapa interactivo</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
