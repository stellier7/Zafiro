"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { collections } from "@/data/collections";

export function Collections() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      id="collections"
      className="py-32 md:py-48 bg-gradient-to-b from-white to-off-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header - minimal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 md:mb-32 space-y-8"
        >
          <span className="inline-block text-xs font-medium text-slate-light uppercase tracking-[0.2em] px-5 py-2.5 bg-white rounded-full shadow-sm">
            Colecciones
          </span>
          
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold tracking-[-0.02em] text-charcoal leading-[1] max-w-3xl mx-auto">
            Nueve historias
          </h2>
        </motion.div>

        {/* Collections grid - tighter, cleaner */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {collections.map((collection, index) => (
            <CollectionCard 
              key={collection.id}
              collection={collection}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionCard({ 
  collection, 
  index, 
  isInView 
}: { 
  collection: any; 
  index: number; 
  isInView: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1] 
      }}
    >
      <a
        href={`/colecciones/${collection.slug}`}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="bg-white rounded-[28px] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-2">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-stone-light/20 via-off-white to-stone/10">
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-24 h-24 bg-charcoal/5 rounded-[20px]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-charcoal/10 via-transparent to-transparent"
            />
          </div>

          {/* Content - minimal text */}
          <div className="p-7 md:p-8">
            <h3 className="font-display text-2xl md:text-3xl font-medium text-charcoal tracking-tight mb-2">
              {collection.name}
            </h3>
            
            <div className="flex items-center gap-2 text-sm font-medium text-slate-light group-hover:gap-3 transition-all duration-300">
              <span>Ver más</span>
              <motion.svg
                animate={isHovered ? { x: 3 } : { x: 0 }}
                transition={{ duration: 0.3 }}
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                className="text-slate-light"
              >
                <path
                  d="M6 12L10 8L6 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </motion.svg>
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}
