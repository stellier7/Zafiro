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
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-off-white via-white to-off-white">
      {/* Subtle parallax background */}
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
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-32 md:py-48">
        <div className="text-center space-y-16 md:space-y-20">
          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <h1 className="font-display text-[clamp(3rem,8vw,7rem)] font-semibold tracking-[-0.02em] text-charcoal leading-[0.95]">
              Espacios que
              <br />
              cuentan historias
            </h1>
            
            <p className="text-[clamp(1rem,2vw,1.5rem)] text-slate-light max-w-2xl mx-auto leading-relaxed font-light">
              Acabados arquitectónicos excepcionales
            </p>
          </motion.div>

          {/* CTAs - refined and minimal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center"
          >
            <a
              href="#collections"
              className="group relative px-10 py-5 bg-charcoal text-white text-[15px] font-medium tracking-[-0.01em] overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] rounded-full"
            >
              Explorar colecciones
            </a>
            
            <a
              href="#showroom"
              className="px-10 py-5 bg-transparent text-charcoal text-[15px] font-medium tracking-[-0.01em] border border-stone-light hover:border-charcoal/30 hover:bg-off-white transition-all duration-300 rounded-full"
            >
              Visitar showroom
            </a>
          </motion.div>
        </div>

        {/* Floating material card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-32 md:mt-40"
        >
          <div className="relative max-w-6xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate/5 to-transparent blur-3xl" />
            
            <div className="relative bg-white rounded-[40px] p-1.5 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.12)] overflow-hidden">
              <div className="aspect-[21/9] bg-gradient-to-br from-stone-light/30 via-off-white to-stone-light/30 rounded-[36px] flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 mx-auto bg-charcoal/5 rounded-[16px]" />
                  <p className="text-sm text-slate-light font-medium">Material showcase</p>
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
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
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
