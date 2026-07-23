"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/config/site";

export function Showroom() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const { showroom } = siteConfig;

  return (
    <section 
      ref={ref}
      id="showroom"
      className="py-24 md:py-40 bg-gradient-to-b from-white to-off-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(circle_at_30%_50%,#000_2px,transparent_2px)] bg-[length:64px_64px]" />

      <div className="relative max-w-6xl mx-auto px-8 md:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 md:mb-28"
        >
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold tracking-[-0.02em] text-charcoal leading-[1] mb-6">
            Visita el showroom
          </h2>
          <p className="text-lg text-slate-light">
            Descubre texturas y acabados en persona
          </p>
        </motion.div>

        {/* Content */}
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Imagery - takes up 3 columns */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 space-y-6"
          >
            {/* Main image */}
            <div className="relative aspect-[16/10] rounded-[40px] overflow-hidden bg-gradient-to-br from-stone-light/15 via-white to-off-white shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 bg-charcoal/5 rounded-[24px]" />
              </div>
            </div>

            {/* Secondary images */}
            <div className="grid grid-cols-2 gap-5">
              {[1, 2].map((i) => (
                <div key={i} className="aspect-[4/3] rounded-[28px] overflow-hidden bg-gradient-to-br from-off-white to-stone-light/20 shadow-md">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-20 h-20 bg-charcoal/5 rounded-[20px]" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Info - takes up 2 columns */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Location */}
            <div className="space-y-4">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-light font-medium">
                Ubicación
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl font-medium text-charcoal tracking-tight">
                  {showroom.name}
                </h3>
                <p className="text-slate-light leading-relaxed">
                  {showroom.address}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="space-y-4 pt-6 border-t border-stone-light/30">
              <div className="text-xs uppercase tracking-[0.2em] text-slate-light font-medium">
                Horario
              </div>
              <div className="space-y-2 text-slate text-sm">
                <p>{showroom.hours.weekdays}</p>
                <p>{showroom.hours.saturday}</p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a
                href={`https://wa.me/${siteConfig.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent('Agendar visita showroom')}`}
                className="flex items-center justify-center gap-2.5 w-full px-8 py-5 bg-charcoal text-white text-[15px] font-medium tracking-[-0.01em] shadow-lg hover:shadow-xl hover:bg-slate-dark transition-all duration-300 rounded-full"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Agendar visita
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
