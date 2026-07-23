"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      className="py-32 md:py-48 bg-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(circle_at_50%_50%,#000_1px,transparent_1px)] bg-[length:32px_32px]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-12">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20 md:mb-32"
        >
          <span className="inline-block text-xs font-medium text-slate-light uppercase tracking-[0.2em] px-5 py-2.5 bg-off-white/80 rounded-full">
            Excelencia
          </span>
        </motion.div>

        {/* Stat cards - card-focused, minimal text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-32"
        >
          {[
            { value: "15+", label: "Años" },
            { value: "1000+", label: "Proyectos" },
            { value: "9", label: "Colecciones" },
            { value: "100%", label: "Calidad" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-off-white hover:bg-white rounded-[24px] p-8 md:p-10 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="space-y-3">
                <div className="text-[clamp(2.5rem,5vw,4rem)] font-display font-semibold text-charcoal tracking-[-0.02em] leading-none">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-light">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Value cards - more cards, less text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid md:grid-cols-3 gap-4 md:gap-6"
        >
          {[
            { icon: "◆", title: "Calidad superior" },
            { icon: "◆", title: "Asesoría experta" },
            { icon: "◆", title: "Visión arquitectónica" }
          ].map((value, index) => (
            <div
              key={index}
              className="group p-10 bg-off-white hover:bg-gradient-to-br hover:from-white hover:to-off-white rounded-[28px] transition-all duration-500 hover:shadow-lg"
            >
              <div className="text-4xl text-charcoal/10 group-hover:text-charcoal/20 transition-colors duration-500 mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-display font-medium text-charcoal tracking-tight">
                {value.title}
              </h3>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
