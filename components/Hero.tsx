"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-off-white to-white">
      {/* Subtle parallax background layer */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, #404040 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
        animate={{
          x: mousePosition.x * 0.5,
          y: mousePosition.y * 0.5,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 30 }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 py-32 md:py-40">
        <div className="text-center space-y-8 md:space-y-12">
          {/* Main headline - Apple-style bold with tight spacing */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight text-charcoal leading-[0.95]">
              Espacios que
              <br />
              cuentan historias
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl lg:text-2xl text-slate-light max-w-3xl mx-auto leading-relaxed font-light"
          >
            Acabados arquitectónicos que transforman visiones en realidad.
            <br className="hidden md:block" />
            Donde el diseño excepcional encuentra la calidad duradera.
          </motion.p>

          {/* CTAs with premium hover states */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <a
              href="#collections"
              className="group relative px-8 py-4 bg-charcoal text-white rounded-[16px] font-medium text-base overflow-hidden transition-all duration-300 hover:shadow-2xl"
            >
              <span className="relative z-10">Explorar colecciones</span>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-dark to-charcoal opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
            
            <a
              href="#showroom"
              className="px-8 py-4 bg-white text-charcoal rounded-[16px] font-medium text-base border-2 border-stone-light hover:border-charcoal transition-all duration-300 hover:shadow-lg"
            >
              Visitar showroom
            </a>
          </motion.div>
        </div>

        {/* Floating material preview card with 3D depth */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 md:mt-32"
        >
          <div className="relative max-w-5xl mx-auto">
            {/* Ambient shadow layer */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate/5 to-transparent blur-3xl" />
            
            {/* Main card */}
            <div className="relative bg-white rounded-[32px] p-1 shadow-ambient overflow-hidden">
              {/* Placeholder for hero imagery */}
              <div className="aspect-[21/9] bg-gradient-to-br from-stone-light via-off-white to-stone-light rounded-[28px] flex items-center justify-center">
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 mx-auto bg-charcoal/5 rounded-[12px]" />
                  <p className="text-sm text-slate-light font-medium">Hero imagery placeholder</p>
                  <p className="text-xs text-stone">Premium material showcase</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-stone-light rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-slate-light rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
