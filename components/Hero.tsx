"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-white via-off-white to-white">
      {/* Parallax background pattern */}
      <motion.div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at 50% 50%, #404040 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px",
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 md:px-16 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center space-y-10"
        >
          {/* Headline */}
          <h1 className="font-display text-[clamp(3.5rem,9vw,8rem)] font-semibold tracking-[-0.03em] text-charcoal leading-[0.95]">
            Cerámica
            <br />
            excepcional
          </h1>

          {/* Subheadline */}
          <p className="text-[clamp(1.125rem,2.5vw,1.75rem)] text-slate-light font-light leading-relaxed max-w-2xl mx-auto">
            Acabados arquitectónicos que transforman espacios
          </p>
        </motion.div>

        {/* Visual element with parallax */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24 md:mt-32"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        >
          <div className="relative max-w-5xl mx-auto">
            {/* Ambient glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate/5 to-transparent blur-3xl" />
            
            {/* Main visual card */}
            <div className="relative bg-white/80 backdrop-blur-sm rounded-[48px] p-2 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] overflow-hidden">
              <div className="aspect-[21/9] bg-gradient-to-br from-stone-light/20 via-white to-stone/10 rounded-[44px] flex items-center justify-center relative overflow-hidden">
                {/* Subtle animated gradient */}
                <motion.div
                  className="absolute inset-0 opacity-30"
                  animate={{
                    background: [
                      "radial-gradient(circle at 20% 50%, #d4d4d4 0%, transparent 50%)",
                      "radial-gradient(circle at 80% 50%, #d4d4d4 0%, transparent 50%)",
                      "radial-gradient(circle at 20% 50%, #d4d4d4 0%, transparent 50%)",
                    ],
                  }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                
                <div className="relative text-center space-y-4">
                  <div className="w-24 h-24 mx-auto bg-charcoal/5 rounded-[24px]" />
                  <p className="text-sm text-slate-light font-medium">Cerámica premium</p>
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
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-stone-light rounded-full flex justify-center pt-2.5"
        >
          <div className="w-1 h-2.5 bg-slate-light rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
