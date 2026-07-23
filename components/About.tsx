"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  };

  return (
    <section 
      ref={ref}
      className="py-24 md:py-32 lg:py-40 bg-white relative overflow-hidden"
    >
      {/* Subtle texture overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(circle_at_50%_50%,#000_1px,transparent_1px)] bg-[length:32px_32px]" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block text-sm font-medium text-slate-light uppercase tracking-wider px-4 py-2 bg-off-white rounded-full">
            La marca
          </span>
        </motion.div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal leading-[1.05]">
              Más que materiales,
              <br />
              creamos experiencias
            </h2>
            
            <div className="space-y-6 text-lg md:text-xl text-slate-light leading-relaxed">
              <p>
                Zafiro es el punto de encuentro entre visión arquitectónica y materialidad excepcional.
              </p>
              
              <p>
                Cada colección es seleccionada por su capacidad de perdurar en el tiempo, 
                tanto en estética como en resistencia técnica.
              </p>
              
              <p className="text-slate font-medium">
                Acompañamos cada proyecto con el mismo nivel de dedicación, 
                desde la conceptualización hasta la instalación final.
              </p>
            </div>
          </motion.div>

          {/* Stats cards with 3D depth */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            {[
              { value: "15+", label: "Años de experiencia" },
              { value: "1000+", label: "Proyectos completados" },
              { value: "9", label: "Colecciones exclusivas" },
              { value: "100%", label: "Compromiso con calidad" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="material-card p-8 hover:shadow-xl"
              >
                <div className="space-y-3">
                  <div className="text-4xl md:text-5xl font-display font-semibold text-charcoal tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-slate-light leading-snug">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Brand values - minimal cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 md:mt-32 grid md:grid-cols-3 gap-6 md:gap-8"
        >
          {[
            { title: "Calidad sin concesiones", desc: "Materiales seleccionados por su excepcionalidad técnica y estética" },
            { title: "Asesoría especializada", desc: "Acompañamiento experto en cada etapa del proyecto" },
            { title: "Visión arquitectónica", desc: "Entendemos el lenguaje del diseño y la construcción" }
          ].map((value, index) => (
            <div
              key={index}
              className="group p-8 bg-off-white hover:bg-white rounded-[20px] transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-12 h-12 mb-6 bg-charcoal/5 group-hover:bg-charcoal/10 rounded-[12px] transition-colors duration-300" />
              <h3 className="text-xl font-display font-medium text-charcoal mb-3">
                {value.title}
              </h3>
              <p className="text-slate-light leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
