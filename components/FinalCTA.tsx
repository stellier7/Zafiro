"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-off-white to-white relative overflow-hidden"
    >
      {/* Ambient background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-slate-light/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-stone/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        {/* Main CTA card with 3D depth */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative">
            {/* Shadow layer for depth */}
            <div className="absolute -inset-4 bg-gradient-to-b from-slate/5 to-transparent rounded-[48px] blur-2xl" />
            
            {/* Main card */}
            <div className="relative bg-white rounded-[40px] shadow-2xl overflow-hidden">
              <div className="p-12 md:p-16 lg:p-20 text-center space-y-12">
                {/* Headline */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal leading-[1.05]">
                    Tu próximo espacio
                    <br className="hidden md:block" />
                    comienza aquí
                  </h2>
                  
                  <p className="text-lg md:text-xl text-slate-light max-w-2xl mx-auto leading-relaxed">
                    Conversemos sobre tu proyecto. Estamos listos para acompañarte desde la primera idea hasta el último detalle.
                  </p>
                </motion.div>

                {/* CTA buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto"
                >
                  <a
                    href="https://wa.me/50412345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center gap-4 p-6 bg-charcoal text-white rounded-[20px] hover:bg-slate-dark transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-white/10 rounded-[12px] flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <div className="font-medium">WhatsApp</div>
                      <div className="text-sm text-white/70">Respuesta inmediata</div>
                    </div>
                  </a>

                  <a
                    href="#showroom"
                    className="group flex flex-col items-center gap-4 p-6 bg-off-white text-charcoal rounded-[20px] hover:bg-stone-light/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-charcoal/5 rounded-[12px] flex items-center justify-center group-hover:bg-charcoal/10 transition-colors duration-300">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <div className="font-medium">Showroom</div>
                      <div className="text-sm text-slate-light">Visita presencial</div>
                    </div>
                  </a>

                  <a
                    href="/catalogo"
                    className="group flex flex-col items-center gap-4 p-6 bg-off-white text-charcoal rounded-[20px] hover:bg-stone-light/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 bg-charcoal/5 rounded-[12px] flex items-center justify-center group-hover:bg-charcoal/10 transition-colors duration-300">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                      </svg>
                    </div>
                    <div className="space-y-1">
                      <div className="font-medium">Catálogo</div>
                      <div className="text-sm text-slate-light">Explorar en digital</div>
                    </div>
                  </a>
                </motion.div>
              </div>

              {/* Subtle bottom accent */}
              <div className="h-1 bg-gradient-to-r from-transparent via-slate-light/20 to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center text-sm text-slate-light"
        >
          <p>© 2026 Zafiro. Acabados arquitectónicos de lujo en Honduras.</p>
        </motion.div>
      </div>
    </section>
  );
}
