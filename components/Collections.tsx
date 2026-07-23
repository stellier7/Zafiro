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
      className="py-24 md:py-32 lg:py-40 bg-gradient-to-b from-white to-off-white relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16 md:mb-24 space-y-6"
        >
          <span className="inline-block text-sm font-medium text-slate-light uppercase tracking-wider px-4 py-2 bg-white rounded-full shadow-sm">
            Colecciones
          </span>
          
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-charcoal leading-[1.05] max-w-3xl mx-auto">
            Cada colección cuenta
            <br className="hidden md:block" />
            una historia distinta
          </h2>
          
          <p className="text-lg md:text-xl text-slate-light max-w-2xl mx-auto">
            Encuentra la que resuena con tu visión arquitectónica
          </p>
        </motion.div>

        {/* Collections grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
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
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1] 
      }}
    >
      <a
        href={`/colecciones/${collection.slug}`}
        className="group block"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="bg-white rounded-[24px] overflow-hidden shadow-lg hover:shadow-ambient transition-all duration-500 ease-out">
          {/* Image container with 3D depth */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-stone-light via-off-white to-stone">
            {/* Placeholder with subtle parallax */}
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              animate={isHovered ? { scale: 1.05 } : { scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-center space-y-3">
                <div className="w-20 h-20 mx-auto bg-charcoal/5 rounded-[16px]" />
                <p className="text-sm text-slate-light font-medium">
                  {collection.name}
                </p>
              </div>
            </motion.div>

            {/* Hover overlay with gradient */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent"
            />
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 space-y-4">
            <h3 className="font-display text-2xl md:text-3xl font-medium text-charcoal tracking-tight group-hover:text-slate transition-colors duration-300">
              {collection.name}
            </h3>
            
            <p className="text-slate-light leading-relaxed line-clamp-3">
              {collection.description}
            </p>

            {/* Subtle arrow indicator */}
            <div className="flex items-center gap-2 text-sm font-medium text-slate group-hover:gap-3 transition-all duration-300">
              <span>Explorar</span>
              <motion.svg
                animate={isHovered ? { x: 3 } : { x: 0 }}
                transition={{ duration: 0.3 }}
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="text-slate"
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
